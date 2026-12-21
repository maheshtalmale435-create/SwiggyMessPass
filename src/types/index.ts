export type DietaryType = 'veg' | 'non-veg' | 'egg';
export type DietaryPreference = 'pure-veg' | 'veg-egg' | 'all';
export type MealSlot = 'breakfast' | 'lunch' | 'snacks' | 'dinner';

export type CuisineType =
  | 'North Indian'
  | 'South Indian'
  | 'Maharashtrian'
  | 'Punjabi'
  | 'Gujarati'
  | 'Healthy Meals'
  | 'Hyderabadi'
  | 'Homestyle Tiffin';

export type ReservationStatus =
  | 'reserved'
  | 'available'
  | 'swapped'
  | 'skipped'
  | 'redeemed'
  | 'waitlisted'
  | 'cancelled';

export type UserRole = 'student' | 'partner' | 'admin' | null;

export interface MenuItem {
  id: string;
  messId: string;
  name: string;
  description: string;
  slot: MealSlot;
  dietary: DietaryType;
  price: number;
  credits: number;
  image: string;
  rating: number;
  available: boolean;
  calories?: string;
  popular?: boolean;
}

export interface WeeklyMenuDay {
  day: string;
  breakfast: string;
  lunch: string;
  snacks: string;
  dinner: string;
}

export interface MessReview {
  id: string;
  studentName: string;
  college: string;
  rating: number;
  date: string;
  comment: string;
  mealTag: string;
}

export interface SlotCapacity {
  capacity: number;
  reserved: number;
  minViable: number;
  isClosed: boolean;
  cutoffTime: string;
  servingHours: string;
}

export interface Mess {
  id: string;
  name: string;
  tagline: string;
  image: string;
  bannerImage: string;
  rating: number;
  reviewCount: number;
  distanceKm: number;
  walkMinutes: number;
  area: string;
  campusHub: string;
  address: string;
  pricePerMeal: number;
  creditsPerMeal: number;
  cuisines: CuisineType[];
  isPureVeg: boolean;
  hasNonVeg: boolean;
  hygieneScore: number;
  fssaiVerified: boolean;
  fssaiNumber: string;
  operatingHours: string;
  compatiblePlans: ('weekly' | 'monthly' | 'custom')[];
  todayPreview: string;
  tags: string[];
  slots: Record<MealSlot, SlotCapacity>;
  weeklyMenu: WeeklyMenuDay[];
  reviews: MessReview[];
  mapCoords: { x: number; y: number };
}

export interface SubscriptionPlan {
  id: 'weekly' | 'monthly' | 'custom';
  name: string;
  badge?: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  credits: number;
  validityDays: number;
  eligibleSlots: MealSlot[];
  maxSwaps: string;
  skipPolicy: string;
  features: string[];
}

export interface ActiveSubscription {
  id: string;
  planId: 'weekly' | 'monthly' | 'custom';
  planName: string;
  totalCredits: number;
  remainingCredits: number;
  mealsUsed: number;
  startDate: string;
  expiryDate: string;
  status: 'active' | 'expired';
  eligibleSlots: MealSlot[];
}

export interface MealReservation {
  id: string;
  studentId: string;
  studentName: string;
  subscriptionId: string;
  messId: string;
  messName: string;
  messArea: string;
  date: string; // YYYY-MM-DD
  slot: MealSlot;
  dishTitle: string;
  creditsUsed: number;
  cashDiffPaid?: number;
  status: ReservationStatus;
  qrToken: string;
  bookedAt: string;
  redeemedAt?: string;
  swappedFromMessName?: string;
  skipReason?: string;
  bookingDeadline: string;
  cancellationDeadline: string;
}

export type PaymentMethodType = 'upi' | 'card' | 'netbanking' | 'wallet';

export interface SavedPaymentMethod {
  id: string;
  type: 'upi' | 'card';
  label: string;
  detail: string;
  expiry?: string;
  isDefault: boolean;
}

export interface WalletTransaction {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'subscription' | 'skip-credit' | 'refund' | 'swap-diff' | 'topup' | 'reward';
  amountInr: number;
  creditsDelta: number;
  status: 'completed' | 'credited' | 'pending';
  paymentMethod?: string;
  receiptId?: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  college: string;
  hostelAddress: string;
  campusHub: string;
  dietaryPreference: DietaryPreference;
  spiceLevel: 'Mild' | 'Medium' | 'Spicy';
  favoriteMessIds: string[];
  preferredCuisines: CuisineType[];
  subscriptionHistory: {
    id: string;
    planName: string;
    period: string;
    amount: number;
    status: 'Active' | 'Completed';
  }[];
  notificationsEnabled: boolean;
  emailAlertsEnabled: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  category: 'reservation' | 'deadline' | 'ready' | 'expiry' | 'credit' | 'menu';
  read: boolean;
  link?: string;
}

export interface DemandForecastPoint {
  day: string;
  confirmed: number;
  expectedWalkIns: number;
  suggestedPrep: number;
  previousDemand: number;
}

export interface PendingMerchant {
  id: string;
  messName: string;
  ownerName: string;
  area: string;
  campusHub: string;
  cuisine: string;
  fssaiNumber: string;
  hygieneAuditScore: number;
  submittedAt: string;
  capacityProposed: number;
  status: 'pending' | 'approved' | 'rejected';
}

export interface AdminComplaint {
  id: string;
  studentName: string;
  messName: string;
  category: 'Food Quality' | 'Hygiene' | 'Portion Size' | 'QR / Billing';
  severity: 'High' | 'Medium' | 'Low';
  description: string;
  createdAt: string;
  status: 'open' | 'investigating' | 'resolved';
}

export interface RefundRequest {
  id: string;
  studentName: string;
  subscriptionId: string;
  reason: string;
  amountInr: number;
  creditsToRestore: number;
  requestedAt: string;
  status: 'pending' | 'approved' | 'declined';
}
