import cors from 'cors';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSeedDatabase, getOffsetDate, SUBSCRIPTION_PLANS_SERVER } from './seedData.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'db.json');

function loadDb() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      const seed = buildSeedDatabase();
      fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2), 'utf8');
      return seed;
    }
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(raw);
  } catch {
    const seed = buildSeedDatabase();
    fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2), 'utf8');
    return seed;
  }
}

function saveDb(db) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
}

function pushNotification(db, notif) {
  db.notifications.unshift({
    ...notif,
    id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    time: 'Just now',
    read: false,
  });
}

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'swiggy-messpass-api', timestamp: new Date().toISOString() });
});

app.get('/api/state', (_req, res) => {
  const db = loadDb();
  res.json(db);
});

app.post('/api/auth/login', (req, res) => {
  const db = loadDb();
  const { role, name } = req.body || {};
  if (!['student', 'partner', 'admin'].includes(role)) {
    return res.status(400).json({ error: 'Invalid role' });
  }
  db.role = role;
  if (name && typeof name === 'string' && name.trim()) {
    db.profile.name = name.trim();
  }
  saveDb(db);
  res.json({ ok: true, role: db.role, profile: db.profile, state: db });
});

app.post('/api/auth/logout', (_req, res) => {
  const db = loadDb();
  db.role = null;
  saveDb(db);
  res.json({ ok: true, state: db });
});

app.post('/api/hub', (req, res) => {
  const db = loadDb();
  const { campusHub } = req.body || {};
  if (!campusHub) return res.status(400).json({ error: 'campusHub required' });
  db.campusHub = campusHub;
  db.profile.campusHub = campusHub;
  saveDb(db);
  res.json({ ok: true, state: db });
});

app.post('/api/profile/favorites/:messId', (req, res) => {
  const db = loadDb();
  const { messId } = req.params;
  const exists = db.profile.favoriteMessIds.includes(messId);
  db.profile.favoriteMessIds = exists
    ? db.profile.favoriteMessIds.filter((id) => id !== messId)
    : [...db.profile.favoriteMessIds, messId];
  saveDb(db);
  res.json({ ok: true, favorited: !exists, state: db });
});

app.patch('/api/profile', (req, res) => {
  const db = loadDb();
  db.profile = { ...db.profile, ...(req.body || {}) };
  saveDb(db);
  res.json({ ok: true, state: db });
});

app.post('/api/payment-methods', (req, res) => {
  const db = loadDb();
  const { type, label, detail, expiry } = req.body || {};
  if (!type || !label || !detail) {
    return res.status(400).json({ error: 'Missing payment method fields' });
  }
  const newMethod = {
    id: `pm-${Date.now()}`,
    type,
    label,
    detail,
    expiry,
    isDefault: db.savedPaymentMethods.length === 0,
  };
  db.savedPaymentMethods.push(newMethod);
  saveDb(db);
  res.json({ ok: true, method: newMethod, state: db });
});

app.post('/api/payment-methods/:id/default', (req, res) => {
  const db = loadDb();
  const { id } = req.params;
  db.savedPaymentMethods = db.savedPaymentMethods.map((m) => ({
    ...m,
    isDefault: m.id === id,
  }));
  saveDb(db);
  res.json({ ok: true, state: db });
});

app.delete('/api/payment-methods/:id', (req, res) => {
  const db = loadDb();
  const { id } = req.params;
  db.savedPaymentMethods = db.savedPaymentMethods.filter((m) => m.id !== id);
  if (db.savedPaymentMethods.length > 0 && !db.savedPaymentMethods.some((m) => m.isDefault)) {
    db.savedPaymentMethods[0].isDefault = true;
  }
  saveDb(db);
  res.json({ ok: true, state: db });
});

app.post('/api/subscriptions/checkout', (req, res) => {
  const db = loadDb();
  const {
    planId,
    customCredits = 24,
    customValidityDays = 21,
    customSlots,
    paymentMethodLabel = 'UPI (aarav.sharma@okicici)',
    promoCode,
    useWalletBalance = false,
  } = req.body || {};

  const plan = SUBSCRIPTION_PLANS_SERVER.find((p) => p.id === planId) ?? SUBSCRIPTION_PLANS_SERVER[1];
  const credits = planId === 'custom' ? Number(customCredits) : plan.credits;
  const validity = planId === 'custom' ? Number(customValidityDays) : plan.validityDays;
  const eligibleSlots =
    planId === 'custom' && Array.isArray(customSlots) && customSlots.length
      ? customSlots
      : plan.eligibleSlots;

  const basePrice = planId === 'custom' ? Math.round(credits * 68) : plan.price;
  let discount = 0;
  if (promoCode === 'CAMPUS50') discount = 50;
  if (promoCode === 'FIRSTPASS') discount = 120;
  const platformFee = 19;
  const gross = Math.max(0, basePrice - discount + platformFee);
  const walletUsed = useWalletBalance ? Math.min(db.walletBalance, gross) : 0;
  const finalPaid = gross - walletUsed;

  const subId = `MP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const receiptId = `RCPT-${Date.now().toString().slice(-6)}`;
  const planLabel =
    planId === 'custom' ? `Custom Pass (${credits} Credits)` : `${plan.name} (${credits} Credits)`;

  db.role = db.role ?? 'student';
  db.walletBalance = Math.max(0, db.walletBalance - walletUsed);
  db.subscription = {
    id: subId,
    planId,
    planName: planLabel,
    totalCredits: credits,
    remainingCredits: db.subscription.remainingCredits + credits,
    mealsUsed: db.subscription.mealsUsed,
    startDate: getOffsetDate(0),
    expiryDate: getOffsetDate(validity),
    status: 'active',
    eligibleSlots,
  };

  db.profile.subscriptionHistory = [
    {
      id: subId,
      planName: planLabel,
      period: `${getOffsetDate(0)} to ${getOffsetDate(validity)}`,
      amount: finalPaid + walletUsed,
      status: 'Active',
    },
    ...db.profile.subscriptionHistory.map((h) => ({ ...h, status: 'Completed' })),
  ];

  db.transactions.unshift({
    id: `tx-${Date.now()}`,
    title: `${plan.name} Purchased`,
    description: `${credits} meal credits • Paid via ${paymentMethodLabel}${
      promoCode ? ` • Promo ${promoCode}` : ''
    }${walletUsed > 0 ? ` (₹${walletUsed} wallet used)` : ''}`,
    date: getOffsetDate(0),
    type: 'subscription',
    amountInr: -(finalPaid + walletUsed),
    creditsDelta: credits,
    status: 'completed',
    paymentMethod: paymentMethodLabel,
    receiptId,
  });

  pushNotification(db, {
    title: 'Subscription Activated',
    message: `${planLabel} is active with ${credits} meal credits. Receipt ${receiptId}.`,
    category: 'credit',
    link: '/subscription',
  });

  saveDb(db);
  res.json({
    ok: true,
    receipt: {
      receiptId,
      subscriptionId: subId,
      planName: planLabel,
      subtotal: basePrice,
      discount,
      platformFee,
      walletUsed,
      totalPaid: finalPaid,
      paymentMethodLabel,
    },
    state: db,
  });
});

app.post('/api/wallet/topup', (req, res) => {
  const db = loadDb();
  const amount = Number(req.body?.amount || 0);
  const paymentMethodLabel = req.body?.paymentMethodLabel || 'UPI Instant';
  if (amount <= 0) return res.status(400).json({ error: 'Invalid topup amount' });

  const receiptId = `RCPT-${Date.now().toString().slice(-6)}`;
  db.walletBalance += amount;
  db.transactions.unshift({
    id: `tx-${Date.now()}`,
    title: 'Wallet Top-Up',
    description: `Added ₹${amount} via ${paymentMethodLabel}`,
    date: getOffsetDate(0),
    type: 'topup',
    amountInr: amount,
    creditsDelta: 0,
    status: 'credited',
    paymentMethod: paymentMethodLabel,
    receiptId,
  });

  pushNotification(db, {
    title: 'Wallet Credited',
    message: `₹${amount} added to your MessPass wallet via ${paymentMethodLabel}.`,
    category: 'credit',
    link: '/wallet',
  });

  saveDb(db);
  res.json({ ok: true, receiptId, state: db });
});

app.post('/api/reservations', (req, res) => {
  const db = loadDb();
  const { messId, date, slot, dishTitle } = req.body || {};
  const mess = db.messes.find((m) => m.id === messId);
  if (!mess) return res.status(404).json({ error: 'Mess not found' });

  const slotInfo = mess.slots[slot];
  if (!slotInfo || slotInfo.isClosed) {
    return res.status(400).json({ error: `${mess.name} is closed for ${slot}.` });
  }

  const existingActive = db.reservations.find(
    (r) =>
      r.date === date &&
      r.slot === slot &&
      ['reserved', 'swapped', 'waitlisted', 'redeemed'].includes(r.status)
  );
  if (existingActive) {
    return res.status(409).json({
      error: `You already have ${existingActive.messName} (${existingActive.status}) for this ${slot}.`,
    });
  }

  const remainingSeats = Math.max(0, slotInfo.capacity - slotInfo.reserved);
  const isWaitlist = remainingSeats === 0;

  if (!isWaitlist && db.subscription.remainingCredits < mess.creditsPerMeal) {
    return res.status(400).json({ error: 'Insufficient meal credits. Please renew your MessPass.' });
  }

  const defaultDish =
    dishTitle ||
    db.menuItems.find((i) => i.messId === messId && i.slot === slot)?.name ||
    `${mess.cuisines[0]} Special ${slot}`;

  const newId = `res-${Date.now()}`;
  const token = `MP-QR-${Math.floor(1000 + Math.random() * 9000)}-${mess.name.slice(0, 3).toUpperCase()}`;

  const newReservation = {
    id: newId,
    studentId: db.profile.id,
    studentName: db.profile.name,
    subscriptionId: db.subscription.id,
    messId: mess.id,
    messName: mess.name,
    messArea: mess.area,
    date,
    slot,
    dishTitle: defaultDish,
    creditsUsed: isWaitlist ? 0 : mess.creditsPerMeal,
    status: isWaitlist ? 'waitlisted' : 'reserved',
    qrToken: token,
    bookedAt: 'Just now',
    bookingDeadline: slotInfo.cutoffTime,
    cancellationDeadline: '1 hr before cutoff',
  };

  const demandReward = !isWaitlist && remainingSeats > slotInfo.capacity * 0.45 ? 10 : 0;

  if (!isWaitlist) {
    slotInfo.reserved = Math.min(slotInfo.capacity, slotInfo.reserved + 1);
    db.subscription.remainingCredits -= mess.creditsPerMeal;
    db.subscription.mealsUsed += 1;
  }

  db.reservations.unshift(newReservation);

  if (demandReward > 0) {
    db.walletBalance += demandReward;
    db.transactions.unshift({
      id: `tx-${Date.now()}`,
      title: 'Smart Demand Balance Reward',
      description: `₹${demandReward} cashback for picking high-availability mess ${mess.name}`,
      date: getOffsetDate(0),
      type: 'reward',
      amountInr: demandReward,
      creditsDelta: 0,
      status: 'credited',
    });
  }

  pushNotification(db, {
    title: isWaitlist ? 'Added to Meal Waitlist' : 'Meal Reservation Confirmed',
    message: isWaitlist
      ? `Waitlisted at ${mess.name} for ${slot}.`
      : `${mess.name} (${slot}) reserved! Show QR ${token} at counter.`,
    category: 'reservation',
    link: '/orders',
  });

  saveDb(db);
  res.json({
    ok: true,
    status: newReservation.status,
    reservationId: newId,
    demandReward,
    state: db,
  });
});

app.post('/api/reservations/:id/swap', (req, res) => {
  const db = loadDb();
  const { id } = req.params;
  const { targetMessId, targetDishTitle } = req.body || {};

  const existing = db.reservations.find((r) => r.id === id);
  const targetMess = db.messes.find((m) => m.id === targetMessId);
  if (!existing || !targetMess) return res.status(404).json({ error: 'Reservation or mess not found' });

  const targetSlot = targetMess.slots[existing.slot];
  if (targetSlot.isClosed || targetSlot.reserved >= targetSlot.capacity) {
    return res.status(400).json({ error: 'Target mess slot is full or closed.' });
  }

  const oldMess = db.messes.find((m) => m.id === existing.messId);
  if (oldMess) {
    oldMess.slots[existing.slot].reserved = Math.max(0, oldMess.slots[existing.slot].reserved - 1);
  }
  targetSlot.reserved = Math.min(targetSlot.capacity, targetSlot.reserved + 1);

  const priceDiff = Math.max(0, targetMess.pricePerMeal - (oldMess?.pricePerMeal ?? targetMess.pricePerMeal));
  db.walletBalance = Math.max(0, db.walletBalance - priceDiff);

  const previousMessName = existing.messName;
  existing.messId = targetMess.id;
  existing.messName = targetMess.name;
  existing.messArea = targetMess.area;
  existing.dishTitle = targetDishTitle || targetMess.todayPreview;
  existing.status = 'swapped';
  existing.swappedFromMessName = previousMessName;
  existing.cashDiffPaid = priceDiff;
  existing.qrToken = `MP-QR-${Math.floor(1000 + Math.random() * 9000)}-${targetMess.name.slice(0, 3).toUpperCase()}`;

  if (priceDiff > 0) {
    db.transactions.unshift({
      id: `tx-${Date.now()}`,
      title: 'Meal Swap Price Adjustment',
      description: `Swapped from ${previousMessName} to ${targetMess.name}`,
      date: getOffsetDate(0),
      type: 'swap-diff',
      amountInr: -priceDiff,
      creditsDelta: 0,
      status: 'completed',
    });
  }

  pushNotification(db, {
    title: 'Meal Swapped Successfully',
    message: `Moved ${existing.slot} to ${targetMess.name}. Updated QR ready.`,
    category: 'reservation',
    link: '/orders',
  });

  saveDb(db);
  res.json({ ok: true, priceDiff, state: db });
});

app.post('/api/reservations/:id/skip', (req, res) => {
  const db = loadDb();
  const { id } = req.params;
  const { reason } = req.body || {};
  const existing = db.reservations.find((r) => r.id === id);
  if (!existing || existing.status === 'redeemed' || existing.status === 'skipped') {
    return res.status(400).json({ error: 'Cannot skip this reservation' });
  }

  const refundCredit = existing.creditsUsed > 0 ? existing.creditsUsed : 1;
  const mess = db.messes.find((m) => m.id === existing.messId);
  if (mess) {
    mess.slots[existing.slot].reserved = Math.max(0, mess.slots[existing.slot].reserved - 1);
  }

  db.subscription.remainingCredits += refundCredit;
  db.subscription.mealsUsed = Math.max(0, db.subscription.mealsUsed - refundCredit);
  existing.status = 'skipped';
  existing.creditsUsed = 0;
  existing.skipReason = reason || 'Skipped before cutoff — credit saved';

  db.transactions.unshift({
    id: `tx-${Date.now()}`,
    title: 'Skipped Meal Credit Saved',
    description: `${existing.messName} (${existing.slot}) skipped before cutoff`,
    date: getOffsetDate(0),
    type: 'skip-credit',
    amountInr: 0,
    creditsDelta: refundCredit,
    status: 'credited',
  });

  pushNotification(db, {
    title: 'Meal Skipped & Credit Saved',
    message: `${refundCredit} meal credit returned to your MessPass balance.`,
    category: 'credit',
    link: '/wallet',
  });

  saveDb(db);
  res.json({ ok: true, refundCredit, state: db });
});

app.post('/api/reservations/:id/cancel', (req, res) => {
  const db = loadDb();
  const { id } = req.params;
  const existing = db.reservations.find((r) => r.id === id);
  if (!existing || existing.status === 'redeemed' || existing.status === 'cancelled') {
    return res.status(400).json({ error: 'Cannot cancel this reservation' });
  }

  const restoreCredits = existing.creditsUsed;
  const mess = db.messes.find((m) => m.id === existing.messId);
  if (mess && existing.status !== 'waitlisted') {
    mess.slots[existing.slot].reserved = Math.max(0, mess.slots[existing.slot].reserved - 1);
  }

  db.subscription.remainingCredits += restoreCredits;
  db.subscription.mealsUsed = Math.max(0, db.subscription.mealsUsed - restoreCredits);
  existing.status = 'cancelled';
  existing.creditsUsed = 0;

  saveDb(db);
  res.json({ ok: true, restoreCredits, state: db });
});

app.post('/api/reservations/:id/redeem', (req, res) => {
  const db = loadDb();
  const { id } = req.params;
  const existing = db.reservations.find((r) => r.id === id);
  if (!existing) return res.status(404).json({ ok: false, message: 'Reservation not found.' });

  if (existing.status === 'redeemed') {
    return res.status(409).json({
      ok: false,
      message: `Duplicate scan blocked — already redeemed at ${existing.redeemedAt ?? 'counter'}.`,
    });
  }
  if (['skipped', 'cancelled', 'waitlisted'].includes(existing.status)) {
    return res.status(400).json({ ok: false, message: `Reservation is ${existing.status}.` });
  }

  const timeLabel = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  existing.status = 'redeemed';
  existing.redeemedAt = `Today, ${timeLabel}`;

  pushNotification(db, {
    title: 'Meal Redeemed via QR',
    message: `Verified at ${existing.messName} (${existing.slot}) at ${timeLabel}.`,
    category: 'ready',
    link: '/orders',
  });

  saveDb(db);
  res.json({ ok: true, message: 'Meal redeemed successfully!', state: db });
});

app.post('/api/reservations/:id/review', (req, res) => {
  const db = loadDb();
  const { id } = req.params;
  const { rating = 5, comment = '' } = req.body || {};
  const reservation = db.reservations.find((r) => r.id === id);
  if (!reservation) return res.status(404).json({ error: 'Reservation not found' });

  const mess = db.messes.find((m) => m.id === reservation.messId);
  if (mess) {
    mess.reviews.unshift({
      id: `rev-${Date.now()}`,
      studentName: db.profile.name,
      college: db.profile.college.split('(')[0].trim(),
      rating: Number(rating),
      date: 'Just now',
      comment: comment.trim() || 'Great meal & smooth QR redemption!',
      mealTag: reservation.slot.toUpperCase(),
    });
    mess.reviewCount += 1;
    mess.rating = Number(((mess.rating * 9 + Number(rating)) / 10).toFixed(1));
  }

  if (!db.ratedReservationIds.includes(id)) {
    db.ratedReservationIds.push(id);
  }
  saveDb(db);
  res.json({ ok: true, state: db });
});

app.post('/api/complaints', (req, res) => {
  const db = loadDb();
  const { messName, category, severity = 'Medium', description } = req.body || {};
  if (!messName || !description) {
    return res.status(400).json({ error: 'Mess name and description are required' });
  }
  db.complaints.unshift({
    id: `cmp-${Date.now().toString().slice(-4)}`,
    studentName: db.profile.name,
    messName,
    category: category || 'Food Quality',
    severity,
    description,
    createdAt: 'Just now',
    status: 'open',
  });
  saveDb(db);
  res.json({ ok: true, state: db });
});

app.post('/api/notifications/read-all', (_req, res) => {
  const db = loadDb();
  db.notifications = db.notifications.map((n) => ({ ...n, read: true }));
  saveDb(db);
  res.json({ ok: true, state: db });
});

app.post('/api/notifications/:id/read', (req, res) => {
  const db = loadDb();
  db.notifications = db.notifications.map((n) =>
    n.id === req.params.id ? { ...n, read: true } : n
  );
  saveDb(db);
  res.json({ ok: true, state: db });
});

// Partner endpoints
app.post('/api/partner/active-mess', (req, res) => {
  const db = loadDb();
  if (req.body?.messId) db.partnerMessId = req.body.messId;
  saveDb(db);
  res.json({ ok: true, state: db });
});

app.post('/api/menu', (req, res) => {
  const db = loadDb();
  const item = req.body || {};
  const newItem = { ...item, id: `menu-${Date.now()}`, rating: 4.5 };
  db.menuItems.unshift(newItem);
  const mess = db.messes.find((m) => m.id === item.messId);
  pushNotification(db, {
    title: 'Mess Menu Updated',
    message: `${mess?.name ?? 'Partner'} added ${item.name}.`,
    category: 'menu',
    link: `/mess/${item.messId}`,
  });
  saveDb(db);
  res.json({ ok: true, item: newItem, state: db });
});

app.patch('/api/menu/:id', (req, res) => {
  const db = loadDb();
  db.menuItems = db.menuItems.map((m) => (m.id === req.params.id ? { ...m, ...(req.body || {}) } : m));
  saveDb(db);
  res.json({ ok: true, state: db });
});

app.patch('/api/messes/:messId/slots/:slot', (req, res) => {
  const db = loadDb();
  const mess = db.messes.find((m) => m.id === req.params.messId);
  if (!mess || !mess.slots[req.params.slot]) return res.status(404).json({ error: 'Slot not found' });
  mess.slots[req.params.slot] = { ...mess.slots[req.params.slot], ...(req.body || {}) };
  saveDb(db);
  res.json({ ok: true, state: db });
});

// Admin endpoints
app.post('/api/admin/merchants/:id/review', (req, res) => {
  const db = loadDb();
  const { decision } = req.body || {};
  db.pendingMerchants = db.pendingMerchants.map((pm) =>
    pm.id === req.params.id ? { ...pm, status: decision } : pm
  );
  saveDb(db);
  res.json({ ok: true, state: db });
});

app.patch('/api/admin/complaints/:id', (req, res) => {
  const db = loadDb();
  const { status } = req.body || {};
  db.complaints = db.complaints.map((c) => (c.id === req.params.id ? { ...c, status } : c));
  saveDb(db);
  res.json({ ok: true, state: db });
});

app.post('/api/admin/refunds/:id/review', (req, res) => {
  const db = loadDb();
  const { decision } = req.body || {};
  db.refundRequests = db.refundRequests.map((r) =>
    r.id === req.params.id ? { ...r, status: decision } : r
  );
  saveDb(db);
  res.json({ ok: true, state: db });
});

app.post('/api/demo/reset', (_req, res) => {
  const seed = buildSeedDatabase();
  saveDb(seed);
  res.json({ ok: true, state: seed });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Swiggy MessPass API running on http://localhost:${PORT}`);
});
