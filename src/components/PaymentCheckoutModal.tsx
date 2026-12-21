import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Building2,
  CheckCircle2,
  CreditCard,
  Lock,
  Receipt,
  Smartphone,
  Tag,
  Wallet,
  X,
} from 'lucide-react';
import { type CheckoutReceipt, useApp } from '../context/AppContext';

type MethodTab = 'upi' | 'card' | 'netbanking';

export const PaymentCheckoutModal: React.FC = () => {
  const { state, checkoutIntent, closeCheckout, completeCheckout } = useApp();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();

  const [tab, setTab] = useState<MethodTab>('upi');
  const [selectedUpiApp, setSelectedUpiApp] = useState('Google Pay');
  const [customUpiId, setCustomUpiId] = useState('aarav.sharma@okicici');
  const [selectedCardId, setSelectedCardId] = useState<string>('pm-card-1');
  const [newCardNumber, setNewCardNumber] = useState('');
  const [newCardExpiry, setNewCardExpiry] = useState('');
  const [newCardCvv, setNewCardCvv] = useState('');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [useWallet, setUseWallet] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [receipt, setReceipt] = useState<CheckoutReceipt | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (checkoutIntent && !dialog.open) {
      setReceipt(null);
      setProcessing(false);
      setAppliedPromo(null);
      setPromoInput('');
      setUseWallet(false);
      dialog.showModal();
    } else if (!checkoutIntent && dialog.open) {
      dialog.close();
    }
  }, [checkoutIntent]);

  if (!checkoutIntent) {
    return <dialog ref={dialogRef} className="hidden" />;
  }

  const isSub = checkoutIntent.kind === 'subscription';
  const discount =
    appliedPromo === 'CAMPUS50' ? 50 : appliedPromo === 'FIRSTPASS' ? 120 : 0;
  const platformFee = isSub ? 19 : 0;
  const grossTotal = Math.max(0, checkoutIntent.amount - discount + platformFee);
  const walletUsed = isSub && useWallet ? Math.min(state.walletBalance, grossTotal) : 0;
  const finalPayable = grossTotal - walletUsed;

  const savedCards = state.savedPaymentMethods.filter((m) => m.type === 'card');

  const resolvePaymentLabel = () => {
    if (finalPayable === 0 && walletUsed > 0) return 'MessPass Wallet';
    if (tab === 'upi') return `${selectedUpiApp} UPI (${customUpiId || 'instant'})`;
    if (tab === 'card') {
      if (selectedCardId === 'new') {
        const last4 = newCardNumber.replace(/\s+/g, '').slice(-4) || '0000';
        return `Card •••• ${last4}`;
      }
      const card = savedCards.find((c) => c.id === selectedCardId);
      return card ? `${card.label} (${card.detail})` : 'Debit / Credit Card';
    }
    return `NetBanking • ${selectedBank}`;
  };

  const handleApplyPromo = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'CAMPUS50' || clean === 'FIRSTPASS') {
      setAppliedPromo(clean);
      setPromoInput(clean);
    }
  };

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 650));
    const res = await completeCheckout({
      paymentMethodLabel: resolvePaymentLabel(),
      promoCode: appliedPromo ?? undefined,
      useWalletBalance: useWallet,
    });
    setProcessing(false);
    if (res) setReceipt(res);
  };

  const handleDone = () => {
    const wasSub = checkoutIntent.kind === 'subscription';
    closeCheckout();
    if (wasSub) navigate('/subscription');
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={closeCheckout}
      aria-labelledby="checkout-title"
      className="w-full max-w-xl rounded-2xl shadow-2xl"
    >
      <div className="max-h-[90dvh] overflow-y-auto rounded-2xl bg-white p-5 text-[#282C3F] sm:p-6">
        <div className="flex items-start justify-between gap-3 border-b border-[#E9E9EB] pb-4">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF3] px-2.5 py-0.5 text-[11px] font-bold text-[#267E3E]">
              <Lock className="h-3 w-3" aria-hidden="true" />
              MessPass Demo Checkout Gateway
            </span>
            <h1 id="checkout-title" className="mt-1.5 text-lg font-extrabold">
              {receipt ? 'Payment Successful' : checkoutIntent.title}
            </h1>
            {!receipt && <p className="text-xs text-[#686B78]">{checkoutIntent.subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={closeCheckout}
            aria-label="Close checkout"
            className="rounded-lg p-1.5 text-[#686B78] hover:bg-[#F7F7F7]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {receipt ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="py-4 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18, delay: 0.08 }}
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#ECFDF3] text-[#267E3E]"
            >
              <CheckCircle2 className="h-8 w-8" />
            </motion.div>
            <h2 className="font-display mt-3 text-xl font-extrabold text-[#282C3F]">
              {receipt.planName} Confirmed!
            </h2>
            <p className="mt-1 text-xs text-[#686B78]">
              Receipt <strong className="font-mono text-[#282C3F]">{receipt.receiptId}</strong> saved to your wallet ledger.
            </p>

            <div className="mt-5 space-y-2 rounded-2xl border border-[#E9E9EB] bg-[#F7F7F7] p-4 text-left text-xs">
              <div className="flex justify-between">
                <span className="text-[#686B78]">Subtotal</span>
                <strong>₹{receipt.subtotal}</strong>
              </div>
              {receipt.discount > 0 && (
                <div className="flex justify-between text-[#267E3E]">
                  <span>Promo Discount</span>
                  <strong>-₹{receipt.discount}</strong>
                </div>
              )}
              {receipt.platformFee > 0 && (
                <div className="flex justify-between">
                  <span className="text-[#686B78]">Platform & QR Fee</span>
                  <strong>₹{receipt.platformFee}</strong>
                </div>
              )}
              {receipt.walletUsed > 0 && (
                <div className="flex justify-between text-[#FC8019]">
                  <span>Wallet Balance Applied</span>
                  <strong>-₹{receipt.walletUsed}</strong>
                </div>
              )}
              <div className="flex justify-between border-t border-[#E9E9EB] pt-2 text-sm font-extrabold">
                <span>Total Paid</span>
                <span>₹{receipt.totalPaid}</span>
              </div>
              <div className="flex items-center gap-1.5 pt-1 text-[11px] text-[#686B78]">
                <Receipt className="h-3.5 w-3.5 text-[#FC8019]" />
                <span>Paid via {receipt.paymentMethodLabel}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDone}
              className="mt-5 w-full rounded-xl bg-[#FC8019] py-3 text-sm font-bold text-white hover:bg-[#E56E0C]"
            >
              {isSub ? 'Go to My Subscription' : 'Done'}
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handlePay} className="mt-4 space-y-5">
            {/* Promo Code & Bill Breakdown */}
            {isSub && (
              <div className="rounded-2xl border border-[#E9E9EB] bg-[#F7F7F7] p-4">
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Enter promo code (CAMPUS50 or FIRSTPASS)"
                    className="flex-1 rounded-xl border border-[#E9E9EB] bg-white px-3 py-2 text-xs font-semibold uppercase focus:border-[#FC8019] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleApplyPromo(promoInput)}
                    className="rounded-xl bg-[#282C3F] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#FC8019]"
                  >
                    Apply
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
                  <button
                    type="button"
                    onClick={() => handleApplyPromo('CAMPUS50')}
                    className="rounded-full border border-dashed border-[#FC8019] bg-white px-2.5 py-0.5 font-bold text-[#FC8019]"
                  >
                    Tap: CAMPUS50 (₹50 off)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyPromo('FIRSTPASS')}
                    className="rounded-full border border-dashed border-[#267E3E] bg-white px-2.5 py-0.5 font-bold text-[#267E3E]"
                  >
                    Tap: FIRSTPASS (₹120 off)
                  </button>
                </div>

                {state.walletBalance > 0 && (
                  <label className="mt-3 flex items-center justify-between rounded-xl border border-[#E9E9EB] bg-white px-3 py-2.5 text-xs">
                    <span className="flex items-center gap-2 font-semibold">
                      <Wallet className="h-4 w-4 text-[#FC8019]" />
                      Use MessPass Wallet (₹{state.walletBalance} available)
                    </span>
                    <input
                      type="checkbox"
                      checked={useWallet}
                      onChange={(e) => setUseWallet(e.target.checked)}
                      className="h-4 w-4 accent-[#FC8019]"
                    />
                  </label>
                )}
              </div>
            )}

            {/* Payment Method Tabs */}
            <div>
              <p className="text-xs font-extrabold text-[#282C3F] uppercase">
                Select Payment Method
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2 rounded-xl bg-[#F7F7F7] p-1">
                {[
                  { id: 'upi' as const, label: 'UPI', icon: Smartphone },
                  { id: 'card' as const, label: 'Card', icon: CreditCard },
                  { id: 'netbanking' as const, label: 'NetBanking', icon: Building2 },
                ].map((m) => {
                  const Icon = m.icon;
                  const active = tab === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setTab(m.id)}
                      className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
                        active ? 'bg-white text-[#FC8019] shadow-2xs' : 'text-[#686B78]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {m.label}
                    </button>
                  );
                })}
              </div>

              {tab === 'upi' && (
                <div className="mt-3 space-y-3 rounded-2xl border border-[#E9E9EB] p-4">
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {['Google Pay', 'PhonePe', 'Paytm', 'BHIM UPI'].map((app) => (
                      <button
                        key={app}
                        type="button"
                        onClick={() => setSelectedUpiApp(app)}
                        className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition ${
                          selectedUpiApp === app
                            ? 'border-[#FC8019] bg-[#FFF3E8] text-[#FC8019]'
                            : 'border-[#E9E9EB] bg-white text-[#282C3F]'
                        }`}
                      >
                        {app}
                      </button>
                    ))}
                  </div>
                  <div>
                    <label htmlFor="checkout-upi" className="block text-xs font-semibold text-[#686B78]">
                      UPI ID
                    </label>
                    <input
                      id="checkout-upi"
                      type="text"
                      required
                      value={customUpiId}
                      onChange={(e) => setCustomUpiId(e.target.value)}
                      placeholder="yourname@okaxis"
                      className="mt-1 w-full rounded-xl border border-[#E9E9EB] px-3 py-2 text-sm focus:border-[#FC8019] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {tab === 'card' && (
                <div className="mt-3 space-y-3 rounded-2xl border border-[#E9E9EB] p-4">
                  {savedCards.map((card) => (
                    <label
                      key={card.id}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border p-3 text-xs ${
                        selectedCardId === card.id
                          ? 'border-[#FC8019] bg-[#FFF3E8]/50'
                          : 'border-[#E9E9EB]'
                      }`}
                    >
                      <div>
                        <p className="font-bold text-[#282C3F]">{card.label}</p>
                        <p className="text-[#686B78]">
                          {card.detail} {card.expiry ? `• Exp ${card.expiry}` : ''}
                        </p>
                      </div>
                      <input
                        type="radio"
                        name="savedCard"
                        checked={selectedCardId === card.id}
                        onChange={() => setSelectedCardId(card.id)}
                        className="accent-[#FC8019]"
                      />
                    </label>
                  ))}

                  <label
                    className={`flex cursor-pointer items-center justify-between rounded-xl border p-3 text-xs ${
                      selectedCardId === 'new'
                        ? 'border-[#FC8019] bg-[#FFF3E8]/50'
                        : 'border-[#E9E9EB]'
                    }`}
                  >
                    <span className="font-bold text-[#282C3F]">Use a new Credit / Debit Card</span>
                    <input
                      type="radio"
                      name="savedCard"
                      checked={selectedCardId === 'new'}
                      onChange={() => setSelectedCardId('new')}
                      className="accent-[#FC8019]"
                    />
                  </label>

                  {selectedCardId === 'new' && (
                    <div className="grid gap-2.5 pt-1 sm:grid-cols-3">
                      <input
                        type="text"
                        required
                        placeholder="Card Number (16 digits)"
                        value={newCardNumber}
                        onChange={(e) => setNewCardNumber(e.target.value)}
                        className="rounded-xl border border-[#E9E9EB] px-3 py-2 text-xs sm:col-span-3"
                      />
                      <input
                        type="text"
                        required
                        placeholder="MM/YY"
                        value={newCardExpiry}
                        onChange={(e) => setNewCardExpiry(e.target.value)}
                        className="rounded-xl border border-[#E9E9EB] px-3 py-2 text-xs sm:col-span-2"
                      />
                      <input
                        type="password"
                        required
                        maxLength={4}
                        placeholder="CVV"
                        value={newCardCvv}
                        onChange={(e) => setNewCardCvv(e.target.value)}
                        className="rounded-xl border border-[#E9E9EB] px-3 py-2 text-xs"
                      />
                    </div>
                  )}
                </div>
              )}

              {tab === 'netbanking' && (
                <div className="mt-3 grid grid-cols-2 gap-2 rounded-2xl border border-[#E9E9EB] p-4">
                  {['HDFC Bank', 'State Bank of India', 'ICICI Bank', 'Axis Bank'].map((bank) => (
                    <button
                      key={bank}
                      type="button"
                      onClick={() => setSelectedBank(bank)}
                      className={`rounded-xl border px-3 py-2.5 text-left text-xs font-bold ${
                        selectedBank === bank
                          ? 'border-[#FC8019] bg-[#FFF3E8] text-[#FC8019]'
                          : 'border-[#E9E9EB] text-[#282C3F]'
                      }`}
                    >
                      {bank}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Summary & Pay Button */}
            <div className="rounded-2xl bg-[#F7F7F7] p-4 text-xs">
              <div className="flex justify-between text-[#686B78]">
                <span>Item Total</span>
                <span>₹{checkoutIntent.amount}</span>
              </div>
              {discount > 0 && (
                <div className="mt-1 flex justify-between font-semibold text-[#267E3E]">
                  <span>Promo ({appliedPromo})</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              {platformFee > 0 && (
                <div className="mt-1 flex justify-between text-[#686B78]">
                  <span>Platform & QR Maintenance Fee</span>
                  <span>₹{platformFee}</span>
                </div>
              )}
              {walletUsed > 0 && (
                <div className="mt-1 flex justify-between font-semibold text-[#FC8019]">
                  <span>Wallet Applied</span>
                  <span>-₹{walletUsed}</span>
                </div>
              )}
              <div className="mt-2.5 flex justify-between border-t border-[#E9E9EB] pt-2.5 text-sm font-extrabold text-[#282C3F]">
                <span>To Pay</span>
                <span>₹{finalPayable}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={processing}
              className="w-full rounded-xl bg-[#FC8019] py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#E56E0C] disabled:opacity-70"
            >
              {processing ? 'Processing Demo Payment...' : `Pay ₹${finalPayable} Securely (Demo)`}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
};
