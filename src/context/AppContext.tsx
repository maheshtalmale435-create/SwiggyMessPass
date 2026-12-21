import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  CAMPUS_HUBS,
  INITIAL_COMPLAINTS,
  INITIAL_MENU_ITEMS,
  INITIAL_MESSES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PENDING_MERCHANTS,
  INITIAL_REFUND_REQUESTS,
  INITIAL_RESERVATIONS,
  INITIAL_STUDENT_PROFILE,
  INITIAL_SUBSCRIPTION,
  INITIAL_TRANSACTIONS,
  SUBSCRIPTION_PLANS,
} from '../data/mockData';
import type {
  ActiveSubscription,
  AdminComplaint,
  MealReservation,
  MealSlot,
  MenuItem,
  Mess,
  NotificationItem,
  PendingMerchant,
  RefundRequest,
  SavedPaymentMethod,
  StudentProfile,
  UserRole,
  WalletTransaction,
} from '../types';
import { getOffsetDate } from '../utils/format';
import { assetUrl } from '../utils/assetUrl';

const STATIC_STORAGE_KEY = 'swiggy_messpass_static_v1';

function normalizeImages(s: PersistedState): PersistedState {
  return {
    ...s,
    messes: s.messes.map((m) => ({
      ...m,
      image: assetUrl(m.image),
      bannerImage: assetUrl(m.bannerImage),
    })),
    menuItems: s.menuItems.map((item) => ({
      ...item,
      image: assetUrl(item.image),
    })),
  };
}

function loadStaticFallback(): PersistedState {
  try {
    const raw = localStorage.getItem(STATIC_STORAGE_KEY);
    if (raw) {
      return normalizeImages({ ...buildInitialPersistedState(), ...JSON.parse(raw) });
    }
  } catch {
    // ignore
  }
  return normalizeImages(buildInitialPersistedState());
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'error' | 'info';
}

export interface CheckoutIntent {
  kind: 'subscription' | 'topup';
  planId?: 'weekly' | 'monthly' | 'custom';
  customCredits?: number;
  customValidityDays?: number;
  customSlots?: MealSlot[];
  amount: number;
  title: string;
  subtitle: string;
}

export interface CheckoutReceipt {
  receiptId: string;
  subscriptionId?: string;
  planName: string;
  subtotal: number;
  discount: number;
  platformFee: number;
  walletUsed: number;
  totalPaid: number;
  paymentMethodLabel: string;
}

interface PersistedState {
  role: UserRole;
  campusHub: string;
  messes: Mess[];
  menuItems: MenuItem[];
  subscription: ActiveSubscription;
  walletBalance: number;
  savedPaymentMethods: SavedPaymentMethod[];
  ratedReservationIds: string[];
  reservations: MealReservation[];
  transactions: WalletTransaction[];
  profile: StudentProfile;
  notifications: NotificationItem[];
  pendingMerchants: PendingMerchant[];
  complaints: AdminComplaint[];
  refundRequests: RefundRequest[];
  partnerMessId: string;
}

const DEFAULT_SAVED_METHODS: SavedPaymentMethod[] = [
  {
    id: 'pm-upi-1',
    type: 'upi',
    label: 'Google Pay UPI',
    detail: 'aarav.sharma@okicici',
    isDefault: true,
  },
  {
    id: 'pm-card-1',
    type: 'card',
    label: 'HDFC Student Visa',
    detail: '•••• •••• •••• 4821',
    expiry: '09/29',
    isDefault: false,
  },
];

function buildInitialPersistedState(): PersistedState {
  return {
    role: 'student',
    campusHub: CAMPUS_HUBS[0],
    messes: INITIAL_MESSES,
    menuItems: INITIAL_MENU_ITEMS,
    subscription: INITIAL_SUBSCRIPTION,
    walletBalance: 460,
    savedPaymentMethods: DEFAULT_SAVED_METHODS,
    ratedReservationIds: [],
    reservations: INITIAL_RESERVATIONS,
    transactions: INITIAL_TRANSACTIONS,
    profile: INITIAL_STUDENT_PROFILE,
    notifications: INITIAL_NOTIFICATIONS,
    pendingMerchants: INITIAL_PENDING_MERCHANTS,
    complaints: INITIAL_COMPLAINTS,
    refundRequests: INITIAL_REFUND_REQUESTS,
    partnerMessId: 'mess-annapurna',
  };
}

async function apiRequest<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || data?.message || 'Request failed');
  }
  return data as T;
}

interface ReserveInput {
  messId: string;
  date: string;
  slot: MealSlot;
  dishTitle?: string;
}

interface SwapInput {
  reservationId: string;
  targetMessId: string;
  targetDishTitle: string;
}

interface CompleteCheckoutInput {
  paymentMethodLabel: string;
  promoCode?: string;
  useWalletBalance?: boolean;
}

interface AppContextValue {
  state: PersistedState;
  backendConnected: boolean;
  isLoading: boolean;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  mobilePreview: boolean;
  setMobilePreview: (v: boolean) => void;
  isMobileFrameChild: boolean;
  authModalOpen: boolean;
  authModalInitialTab: Exclude<UserRole, null>;
  openAuthModal: (tab?: Exclude<UserRole, null>) => void;
  closeAuthModal: () => void;
  checkoutIntent: CheckoutIntent | null;
  openCheckout: (intent: CheckoutIntent) => void;
  closeCheckout: () => void;
  completeCheckout: (input: CompleteCheckoutInput) => Promise<CheckoutReceipt | null>;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  loginAsRole: (role: Exclude<UserRole, null>, nameOverride?: string) => Promise<void>;
  logout: () => Promise<void>;
  setCampusHub: (hub: string) => Promise<void>;
  toggleFavoriteMess: (messId: string) => Promise<void>;
  reserveMeal: (input: ReserveInput) => Promise<{
    ok: boolean;
    status?: 'reserved' | 'waitlisted';
    reservationId?: string;
  }>;
  swapMeal: (input: SwapInput) => Promise<{ ok: boolean }>;
  skipMeal: (reservationId: string, reason: string) => Promise<void>;
  cancelReservation: (reservationId: string) => Promise<void>;
  redeemReservationQr: (reservationId: string) => Promise<{ ok: boolean; message: string }>;
  submitMealReview: (reservationId: string, rating: number, comment: string) => Promise<void>;
  submitComplaint: (input: {
    messName: string;
    category: AdminComplaint['category'];
    severity: AdminComplaint['severity'];
    description: string;
  }) => Promise<void>;
  addPaymentMethod: (input: {
    type: 'upi' | 'card';
    label: string;
    detail: string;
    expiry?: string;
  }) => Promise<void>;
  setDefaultPaymentMethod: (id: string) => Promise<void>;
  removePaymentMethod: (id: string) => Promise<void>;
  topUpWallet: (amount: number, paymentMethodLabel?: string) => Promise<void>;
  updateProfile: (patch: Partial<StudentProfile>) => Promise<void>;
  markNotificationRead: (id: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  setPartnerMessId: (messId: string) => Promise<void>;
  addMenuItem: (item: Omit<MenuItem, 'id' | 'rating'>) => Promise<void>;
  updateMenuItem: (id: string, patch: Partial<MenuItem>) => Promise<void>;
  toggleMenuItemAvailability: (id: string) => Promise<void>;
  updateMessSlotCapacity: (
    messId: string,
    slot: MealSlot,
    patch: { capacity?: number; minViable?: number; isClosed?: boolean }
  ) => Promise<void>;
  reviewPendingMerchant: (merchantId: string, decision: 'approved' | 'rejected') => Promise<void>;
  updateComplaintStatus: (complaintId: string, status: AdminComplaint['status']) => Promise<void>;
  reviewRefundRequest: (refundId: string, decision: 'approved' | 'declined') => Promise<void>;
  resetDemoData: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadStaticFallback);
  const [backendConnected, setBackendConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobilePreview, setMobilePreview] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalInitialTab, setAuthModalInitialTab] = useState<Exclude<UserRole, null>>('student');
  const [checkoutIntent, setCheckoutIntent] = useState<CheckoutIntent | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const isMobileFrameChild =
    typeof window !== 'undefined' &&
    (window.location.search.includes('view=mobile') || window.self !== window.top);

  useEffect(() => {
    if (!backendConnected) {
      try {
        localStorage.setItem(STATIC_STORAGE_KEY, JSON.stringify(state));
      } catch {
        // ignore storage quota errors
      }
    }
  }, [state, backendConnected]);

  useEffect(() => {
    let active = true;
    apiRequest<PersistedState>('/api/state')
      .then((serverState) => {
        if (!active) return;
        setState(normalizeImages(serverState));
        setBackendConnected(true);
      })
      .catch(() => {
        if (!active) return;
        setBackendConnected(false);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const pushToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    window.setTimeout(() => {
      dismissToast(id);
    }, 4200);
  };

  const openAuthModal = (tab: Exclude<UserRole, null> = 'student') => {
    setAuthModalInitialTab(tab);
    setAuthModalOpen(true);
  };
  const closeAuthModal = () => setAuthModalOpen(false);

  const openCheckout = (intent: CheckoutIntent) => setCheckoutIntent(intent);
  const closeCheckout = () => setCheckoutIntent(null);

  const loginAsRole = async (role: Exclude<UserRole, null>, nameOverride?: string) => {
    try {
      const res = await apiRequest<{ state: PersistedState }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ role, name: nameOverride }),
      });
      setState(res.state);
      setBackendConnected(true);
    } catch {
      setState((prev) => ({
        ...prev,
        role,
        profile: nameOverride ? { ...prev.profile, name: nameOverride } : prev.profile,
      }));
    }
    setAuthModalOpen(false);
    const label =
      role === 'student' ? 'Student Account' : role === 'partner' ? 'Mess Partner Portal' : 'Admin Console';
    pushToast({ title: `Signed in to ${label}`, description: 'Session saved on server.', variant: 'success' });
  };

  const logout = async () => {
    try {
      const res = await apiRequest<{ state: PersistedState }>('/api/auth/logout', { method: 'POST' });
      setState(res.state);
    } catch {
      setState((prev) => ({ ...prev, role: null }));
    }
    pushToast({ title: 'Signed out', description: 'Sign back in anytime.', variant: 'info' });
  };

  const setCampusHub = async (campusHub: string) => {
    try {
      const res = await apiRequest<{ state: PersistedState }>('/api/hub', {
        method: 'POST',
        body: JSON.stringify({ campusHub }),
      });
      setState(res.state);
    } catch {
      setState((prev) => ({ ...prev, campusHub, profile: { ...prev.profile, campusHub } }));
    }
    pushToast({ title: 'Campus hub updated', description: campusHub, variant: 'info' });
  };

  const toggleFavoriteMess = async (messId: string) => {
    const mess = state.messes.find((m) => m.id === messId);
    try {
      const res = await apiRequest<{ favorited: boolean; state: PersistedState }>(
        `/api/profile/favorites/${messId}`,
        { method: 'POST' }
      );
      setState(res.state);
      if (mess) {
        pushToast({
          title: res.favorited ? 'Added to favorites' : 'Removed from favorites',
          description: mess.name,
          variant: 'info',
        });
      }
    } catch {
      const exists = state.profile.favoriteMessIds.includes(messId);
      setState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          favoriteMessIds: exists
            ? prev.profile.favoriteMessIds.filter((id) => id !== messId)
            : [...prev.profile.favoriteMessIds, messId],
        },
      }));
    }
  };

  const completeCheckout = async ({
    paymentMethodLabel,
    promoCode,
    useWalletBalance = false,
  }: CompleteCheckoutInput): Promise<CheckoutReceipt | null> => {
    if (!checkoutIntent) return null;

    if (checkoutIntent.kind === 'topup') {
      await topUpWallet(checkoutIntent.amount, paymentMethodLabel);
      return {
        receiptId: `RCPT-${Date.now().toString().slice(-6)}`,
        planName: `Wallet Top-Up (₹${checkoutIntent.amount})`,
        subtotal: checkoutIntent.amount,
        discount: 0,
        platformFee: 0,
        walletUsed: 0,
        totalPaid: checkoutIntent.amount,
        paymentMethodLabel,
      };
    }

    const planId = checkoutIntent.planId ?? 'monthly';
    try {
      const res = await apiRequest<{ receipt: CheckoutReceipt; state: PersistedState }>(
        '/api/subscriptions/checkout',
        {
          method: 'POST',
          body: JSON.stringify({
            planId,
            customCredits: checkoutIntent.customCredits,
            customValidityDays: checkoutIntent.customValidityDays,
            customSlots: checkoutIntent.customSlots,
            paymentMethodLabel,
            promoCode,
            useWalletBalance,
          }),
        }
      );
      setState(res.state);
      pushToast({
        title: `${res.receipt.planName} activated!`,
        description: `Receipt ${res.receipt.receiptId} • Paid via ${paymentMethodLabel}`,
        variant: 'success',
      });
      return res.receipt;
    } catch {
      const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId) ?? SUBSCRIPTION_PLANS[1];
      const credits = planId === 'custom' ? (checkoutIntent.customCredits ?? 24) : plan.credits;
      const validity = planId === 'custom' ? (checkoutIntent.customValidityDays ?? 21) : plan.validityDays;
      const subId = `MP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      setState((prev) => ({
        ...prev,
        role: prev.role ?? 'student',
        subscription: {
          ...prev.subscription,
          id: subId,
          planId,
          planName: `${plan.name} (${credits} Credits)`,
          totalCredits: credits,
          remainingCredits: prev.subscription.remainingCredits + credits,
          startDate: getOffsetDate(0),
          expiryDate: getOffsetDate(validity),
        },
      }));
      return {
        receiptId: `RCPT-${Date.now().toString().slice(-6)}`,
        subscriptionId: subId,
        planName: plan.name,
        subtotal: checkoutIntent.amount,
        discount: 0,
        platformFee: 19,
        walletUsed: 0,
        totalPaid: checkoutIntent.amount + 19,
        paymentMethodLabel,
      };
    }
  };

  const reserveMeal = async ({
    messId,
    date,
    slot,
    dishTitle,
  }: ReserveInput): Promise<{ ok: boolean; status?: 'reserved' | 'waitlisted'; reservationId?: string }> => {
    if (!state.role) {
      openAuthModal('student');
      pushToast({ title: 'Sign in required', description: 'Please sign in as a student first.', variant: 'info' });
      return { ok: false };
    }

    try {
      const res = await apiRequest<{
        ok: boolean;
        status: 'reserved' | 'waitlisted';
        reservationId: string;
        demandReward: number;
        state: PersistedState;
      }>('/api/reservations', {
        method: 'POST',
        body: JSON.stringify({ messId, date, slot, dishTitle }),
      });
      setState(res.state);
      const mess = res.state.messes.find((m) => m.id === messId);
      pushToast({
        title: res.status === 'waitlisted' ? 'Joined waitlist' : 'Meal reserved!',
        description:
          res.status === 'waitlisted'
            ? `${mess?.name ?? 'Mess'} is at full capacity.`
            : `${mess?.name ?? 'Mess'} confirmed${res.demandReward ? ` (+₹${res.demandReward} reward!)` : ''}`,
        variant: res.status === 'waitlisted' ? 'info' : 'success',
      });
      return { ok: true, status: res.status, reservationId: res.reservationId };
    } catch (err) {
      pushToast({
        title: 'Unable to reserve',
        description: err instanceof Error ? err.message : 'Please try again.',
        variant: 'error',
      });
      return { ok: false };
    }
  };

  const swapMeal = async ({ reservationId, targetMessId, targetDishTitle }: SwapInput) => {
    try {
      const res = await apiRequest<{ ok: boolean; priceDiff: number; state: PersistedState }>(
        `/api/reservations/${reservationId}/swap`,
        {
          method: 'POST',
          body: JSON.stringify({ targetMessId, targetDishTitle }),
        }
      );
      setState(res.state);
      const targetMess = res.state.messes.find((m) => m.id === targetMessId);
      pushToast({
        title: 'Meal swapped!',
        description: `Now dining at ${targetMess?.name ?? 'new mess'}${
          res.priceDiff > 0 ? ` (₹${res.priceDiff} upgrade diff applied)` : ' (0 extra fee)'
        }.`,
        variant: 'success',
      });
      return { ok: true };
    } catch (err) {
      pushToast({
        title: 'Swap failed',
        description: err instanceof Error ? err.message : 'Slot unavailable.',
        variant: 'error',
      });
      return { ok: false };
    }
  };

  const skipMeal = async (reservationId: string, reason: string) => {
    try {
      const res = await apiRequest<{ refundCredit: number; state: PersistedState }>(
        `/api/reservations/${reservationId}/skip`,
        {
          method: 'POST',
          body: JSON.stringify({ reason }),
        }
      );
      setState(res.state);
      pushToast({
        title: 'Meal skipped',
        description: `${res.refundCredit} meal credit saved back to your MessPass.`,
        variant: 'success',
      });
    } catch (err) {
      pushToast({
        title: 'Skip failed',
        description: err instanceof Error ? err.message : 'Could not skip meal.',
        variant: 'error',
      });
    }
  };

  const cancelReservation = async (reservationId: string) => {
    try {
      const res = await apiRequest<{ restoreCredits: number; state: PersistedState }>(
        `/api/reservations/${reservationId}/cancel`,
        { method: 'POST' }
      );
      setState(res.state);
      pushToast({
        title: 'Reservation cancelled',
        description:
          res.restoreCredits > 0 ? `${res.restoreCredits} credit restored to your pass.` : 'Removed from waitlist.',
        variant: 'info',
      });
    } catch (err) {
      pushToast({
        title: 'Cancel failed',
        description: err instanceof Error ? err.message : 'Could not cancel.',
        variant: 'error',
      });
    }
  };

  const redeemReservationQr = async (reservationId: string) => {
    try {
      const res = await apiRequest<{ ok: boolean; message: string; state: PersistedState }>(
        `/api/reservations/${reservationId}/redeem`,
        { method: 'POST' }
      );
      setState(res.state);
      pushToast({ title: 'QR Verified & Redeemed!', description: res.message, variant: 'success' });
      return { ok: true, message: res.message };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Scan rejected.';
      pushToast({ title: 'QR Verification Blocked', description: msg, variant: 'error' });
      return { ok: false, message: msg };
    }
  };

  const submitMealReview = async (reservationId: string, rating: number, comment: string) => {
    const res = await apiRequest<{ state: PersistedState }>(`/api/reservations/${reservationId}/review`, {
      method: 'POST',
      body: JSON.stringify({ rating, comment }),
    });
    setState(res.state);
    pushToast({ title: 'Thanks for rating!', description: 'Your review is now live on the mess page.', variant: 'success' });
  };

  const submitComplaint = async (input: {
    messName: string;
    category: AdminComplaint['category'];
    severity: AdminComplaint['severity'];
    description: string;
  }) => {
    const res = await apiRequest<{ state: PersistedState }>('/api/complaints', {
      method: 'POST',
      body: JSON.stringify(input),
    });
    setState(res.state);
    pushToast({
      title: 'Support ticket submitted',
      description: 'Visible immediately in the Admin Quality & Disputes queue.',
      variant: 'success',
    });
  };

  const addPaymentMethod = async (input: {
    type: 'upi' | 'card';
    label: string;
    detail: string;
    expiry?: string;
  }) => {
    const res = await apiRequest<{ state: PersistedState }>('/api/payment-methods', {
      method: 'POST',
      body: JSON.stringify(input),
    });
    setState(res.state);
    pushToast({ title: 'Payment method saved', description: input.detail, variant: 'success' });
  };

  const setDefaultPaymentMethod = async (id: string) => {
    const res = await apiRequest<{ state: PersistedState }>(`/api/payment-methods/${id}/default`, {
      method: 'POST',
    });
    setState(res.state);
    pushToast({ title: 'Default payment method updated', variant: 'info' });
  };

  const removePaymentMethod = async (id: string) => {
    const res = await apiRequest<{ state: PersistedState }>(`/api/payment-methods/${id}`, {
      method: 'DELETE',
    });
    setState(res.state);
    pushToast({ title: 'Payment method removed', variant: 'info' });
  };

  const topUpWallet = async (amount: number, paymentMethodLabel = 'UPI Instant') => {
    if (amount <= 0) return;
    try {
      const res = await apiRequest<{ state: PersistedState }>('/api/wallet/topup', {
        method: 'POST',
        body: JSON.stringify({ amount, paymentMethodLabel }),
      });
      setState(normalizeImages(res.state));
    } catch {
      setState((prev) => ({
        ...prev,
        walletBalance: prev.walletBalance + amount,
        transactions: [
          {
            id: `tx-${Date.now()}`,
            title: 'Wallet Top-Up',
            description: `Added ₹${amount} via ${paymentMethodLabel}`,
            date: getOffsetDate(0),
            type: 'topup',
            amountInr: amount,
            creditsDelta: 0,
            status: 'credited',
            paymentMethod: paymentMethodLabel,
          },
          ...prev.transactions,
        ],
      }));
    }
    pushToast({ title: `₹${amount} added to wallet`, description: `Paid via ${paymentMethodLabel}`, variant: 'success' });
  };

  const updateProfile = async (patch: Partial<StudentProfile>) => {
    const res = await apiRequest<{ state: PersistedState }>('/api/profile', {
      method: 'PATCH',
      body: JSON.stringify(patch),
    });
    setState(res.state);
    pushToast({ title: 'Profile updated', description: 'Saved to backend.', variant: 'success' });
  };

  const markNotificationRead = async (id: string) => {
    const res = await apiRequest<{ state: PersistedState }>(`/api/notifications/${id}/read`, {
      method: 'POST',
    });
    setState(res.state);
  };

  const markAllNotificationsRead = async () => {
    const res = await apiRequest<{ state: PersistedState }>('/api/notifications/read-all', {
      method: 'POST',
    });
    setState(res.state);
  };

  const setPartnerMessId = async (messId: string) => {
    const res = await apiRequest<{ state: PersistedState }>('/api/partner/active-mess', {
      method: 'POST',
      body: JSON.stringify({ messId }),
    });
    setState(res.state);
  };

  const addMenuItem = async (item: Omit<MenuItem, 'id' | 'rating'>) => {
    const res = await apiRequest<{ state: PersistedState }>('/api/menu', {
      method: 'POST',
      body: JSON.stringify(item),
    });
    setState(res.state);
    pushToast({ title: 'Menu item published', description: item.name, variant: 'success' });
  };

  const updateMenuItem = async (id: string, patch: Partial<MenuItem>) => {
    const res = await apiRequest<{ state: PersistedState }>(`/api/menu/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(patch),
    });
    setState(res.state);
    pushToast({ title: 'Dish updated', variant: 'success' });
  };

  const toggleMenuItemAvailability = async (id: string) => {
    const current = state.menuItems.find((m) => m.id === id);
    if (!current) return;
    await updateMenuItem(id, { available: !current.available });
  };

  const updateMessSlotCapacity = async (
    messId: string,
    slot: MealSlot,
    patch: { capacity?: number; minViable?: number; isClosed?: boolean }
  ) => {
    const res = await apiRequest<{ state: PersistedState }>(`/api/messes/${messId}/slots/${slot}`, {
      method: 'PATCH',
      body: JSON.stringify(patch),
    });
    setState(res.state);
    pushToast({ title: `${slot.toUpperCase()} slot settings saved`, variant: 'success' });
  };

  const reviewPendingMerchant = async (merchantId: string, decision: 'approved' | 'rejected') => {
    const res = await apiRequest<{ state: PersistedState }>(`/api/admin/merchants/${merchantId}/review`, {
      method: 'POST',
      body: JSON.stringify({ decision }),
    });
    setState(res.state);
    pushToast({
      title: decision === 'approved' ? 'Merchant Verified & Approved' : 'Merchant Application Rejected',
      variant: decision === 'approved' ? 'success' : 'info',
    });
  };

  const updateComplaintStatus = async (complaintId: string, status: AdminComplaint['status']) => {
    const res = await apiRequest<{ state: PersistedState }>(`/api/admin/complaints/${complaintId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    setState(res.state);
    pushToast({ title: `Dispute marked as ${status}`, variant: 'success' });
  };

  const reviewRefundRequest = async (refundId: string, decision: 'approved' | 'declined') => {
    const res = await apiRequest<{ state: PersistedState }>(`/api/admin/refunds/${refundId}/review`, {
      method: 'POST',
      body: JSON.stringify({ decision }),
    });
    setState(res.state);
    pushToast({
      title: decision === 'approved' ? 'Refund Approved' : 'Refund Declined',
      variant: decision === 'approved' ? 'success' : 'info',
    });
  };

  const resetDemoData = async () => {
    try {
      const res = await apiRequest<{ state: PersistedState }>('/api/demo/reset', { method: 'POST' });
      setState(normalizeImages(res.state));
    } catch {
      localStorage.removeItem(STATIC_STORAGE_KEY);
      setState(normalizeImages(buildInitialPersistedState()));
    }
    pushToast({ title: 'Demo database reset', description: 'Restored fresh seed data.', variant: 'info' });
  };

  const value: AppContextValue = {
    state,
    backendConnected,
    isLoading,
    searchQuery,
    setSearchQuery,
    mobilePreview,
    setMobilePreview,
    isMobileFrameChild,
    authModalOpen,
    authModalInitialTab,
    openAuthModal,
    closeAuthModal,
    checkoutIntent,
    openCheckout,
    closeCheckout,
    completeCheckout,
    toasts,
    dismissToast,
    pushToast,
    loginAsRole,
    logout,
    setCampusHub,
    toggleFavoriteMess,
    reserveMeal,
    swapMeal,
    skipMeal,
    cancelReservation,
    redeemReservationQr,
    submitMealReview,
    submitComplaint,
    addPaymentMethod,
    setDefaultPaymentMethod,
    removePaymentMethod,
    topUpWallet,
    updateProfile,
    markNotificationRead,
    markAllNotificationsRead,
    setPartnerMessId,
    addMenuItem,
    updateMenuItem,
    toggleMenuItemAvailability,
    updateMessSlotCapacity,
    reviewPendingMerchant,
    updateComplaintStatus,
    reviewRefundRequest,
    resetDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
