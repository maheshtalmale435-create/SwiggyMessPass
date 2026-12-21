import type { MealSlot, ReservationStatus } from '../types';

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatSlotLabel(slot: MealSlot): string {
  switch (slot) {
    case 'breakfast':
      return 'Breakfast';
    case 'lunch':
      return 'Lunch';
    case 'snacks':
      return 'Evening Snacks';
    case 'dinner':
      return 'Dinner';
  }
}

export function formatDateShort(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00`);
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export function formatDateDay(dateStr: string): { weekday: string; dayNum: string; month: string } {
  const d = new Date(`${dateStr}T00:00:00`);
  return {
    weekday: d.toLocaleDateString('en-IN', { weekday: 'short' }),
    dayNum: String(d.getDate()),
    month: d.toLocaleDateString('en-IN', { month: 'short' }),
  };
}

export function getOffsetDate(daysFromToday: number): string {
  const base = new Date();
  base.setHours(0, 0, 0, 0);
  base.setDate(base.getDate() + daysFromToday);
  const y = base.getFullYear();
  const m = String(base.getMonth() + 1).padStart(2, '0');
  const d = String(base.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getStatusMeta(status: ReservationStatus): {
  label: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
} {
  switch (status) {
    case 'reserved':
      return {
        label: 'Reserved',
        bgClass: 'bg-[#FFF3E8]',
        textClass: 'text-[#C85A00]',
        borderClass: 'border-[#FC8019]/30',
      };
    case 'redeemed':
      return {
        label: 'Redeemed',
        bgClass: 'bg-[#ECFDF3]',
        textClass: 'text-[#267E3E]',
        borderClass: 'border-[#267E3E]/30',
      };
    case 'swapped':
      return {
        label: 'Swapped',
        bgClass: 'bg-[#EFF6FF]',
        textClass: 'text-[#1D4ED8]',
        borderClass: 'border-[#3B82F6]/30',
      };
    case 'skipped':
      return {
        label: 'Skipped',
        bgClass: 'bg-[#F7F7F7]',
        textClass: 'text-[#686B78]',
        borderClass: 'border-[#E9E9EB]',
      };
    case 'waitlisted':
      return {
        label: 'Waitlisted',
        bgClass: 'bg-[#FEF3C7]',
        textClass: 'text-[#92400E]',
        borderClass: 'border-[#F59E0B]/40',
      };
    case 'cancelled':
      return {
        label: 'Cancelled',
        bgClass: 'bg-[#FEF2F2]',
        textClass: 'text-[#E23744]',
        borderClass: 'border-[#E23744]/30',
      };
    case 'available':
    default:
      return {
        label: 'Available',
        bgClass: 'bg-white',
        textClass: 'text-[#282C3F]',
        borderClass: 'border-dashed border-[#D4D5D9]',
      };
  }
}
