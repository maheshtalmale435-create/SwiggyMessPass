import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeftRight,
  Calendar,
  ChevronRight,
  Clock,
  PauseCircle,
  Plus,
  QrCode,
  Sparkles,
  Ticket,
  UtensilsCrossed,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { MealReservation, MealSlot } from '../types';
import { formatDateDay, formatDateShort, formatSlotLabel, getOffsetDate } from '../utils/format';
import { StatusBadge } from '../components/StatusBadge';
import { SwapMealModal } from '../components/SwapMealModal';
import { SkipMealModal } from '../components/SkipMealModal';

const CALENDAR_SLOTS: MealSlot[] = ['breakfast', 'lunch', 'dinner'];

export const MySubscriptionPage: React.FC = () => {
  const { state, cancelReservation } = useApp();
  const navigate = useNavigate();

  const [swapTarget, setSwapTarget] = useState<MealReservation | null>(null);
  const [skipTarget, setSkipTarget] = useState<MealReservation | null>(null);

  const weekDates = useMemo(() => Array.from({ length: 7 }, (_, i) => getOffsetDate(i)), []);

  const nextScheduled = useMemo(() => {
    return (
      state.reservations.find(
        (r) => (r.status === 'reserved' || r.status === 'swapped') && r.date >= getOffsetDate(0)
      ) ?? null
    );
  }, [state.reservations]);

  // Demand distribution check: see if any popular mess is >= 90% full for lunch/dinner
  const crowdedMess = state.messes.find(
    (m) => m.slots.lunch.reserved / Math.max(1, m.slots.lunch.capacity) >= 0.9
  );
  const balancedMess = state.messes.find(
    (m) =>
      m.id !== crowdedMess?.id &&
      m.slots.lunch.capacity - m.slots.lunch.reserved > m.slots.lunch.capacity * 0.45
  );

  const getReservationForCell = (date: string, slot: MealSlot) => {
    return state.reservations.find(
      (r) => r.date === date && r.slot === slot && r.status !== 'cancelled'
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#282C3F] sm:text-3xl">
            My Subscription Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#686B78]">
            Manage your weekly meal calendar, swap participating messes, or skip meals before cutoff.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/reserve"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FC8019] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#E56E0C]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Reserve a Meal
          </Link>
          <Link
            to="/plans"
            className="rounded-xl border border-[#E9E9EB] bg-white px-4 py-2.5 text-xs font-bold text-[#282C3F] hover:border-[#FC8019]"
          >
            Upgrade / Renew Pass
          </Link>
        </div>
      </div>

      {/* Overview Stat Cards (2x2 compact grid on mobile, 4-col on desktop) */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E9E9EB] bg-white p-3.5 shadow-2xs sm:p-5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#686B78] sm:text-xs">
            <span>Active Plan</span>
            <Ticket className="h-4 w-4 shrink-0 text-[#FC8019]" aria-hidden="true" />
          </div>
          <p className="mt-1.5 line-clamp-2 text-xs font-extrabold text-[#282C3F] sm:mt-2 sm:text-base">
            {state.subscription.planName}
          </p>
          <p className="mt-1 text-[10px] text-[#686B78] sm:text-xs">ID: {state.subscription.id}</p>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#FC8019]/30 bg-[#FFF3E8]/60 p-3.5 shadow-2xs sm:p-5">
          <div className="min-w-0">
            <div className="flex items-center gap-1 text-[11px] font-semibold text-[#282C3F] sm:text-xs">
              <UtensilsCrossed className="h-3.5 w-3.5 shrink-0 text-[#FC8019]" aria-hidden="true" />
              <span className="truncate">Credits Left</span>
            </div>
            <p className="font-display mt-1.5 text-2xl font-extrabold text-[#FC8019] sm:mt-2 sm:text-3xl">
              {state.subscription.remainingCredits}
              <span className="ml-1 text-[11px] font-bold text-[#686B78] sm:text-xs">
                / {state.subscription.totalCredits}
              </span>
            </p>
            <p className="mt-0.5 text-[10px] font-medium text-[#282C3F] sm:text-xs">
              {state.subscription.mealsUsed} used
            </p>
          </div>
          <svg width="46" height="46" viewBox="0 0 56 56" className="shrink-0 -rotate-90 sm:h-14 sm:w-14" aria-hidden="true">
            <circle cx="28" cy="28" r="22" fill="none" stroke="#FFE2C7" strokeWidth="5" />
            <motion.circle
              cx="28"
              cy="28"
              r="22"
              fill="none"
              stroke="#FC8019"
              strokeWidth="5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{
                pathLength: Math.min(
                  1,
                  state.subscription.remainingCredits / Math.max(1, state.subscription.totalCredits)
                ),
              }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
        </div>

        <div className="rounded-2xl border border-[#E9E9EB] bg-white p-3.5 shadow-2xs sm:p-5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#686B78] sm:text-xs">
            <span>Expiry</span>
            <Calendar className="h-4 w-4 shrink-0 text-[#267E3E]" aria-hidden="true" />
          </div>
          <p className="mt-1.5 text-sm font-extrabold text-[#282C3F] sm:mt-2 sm:text-lg">
            {formatDateShort(state.subscription.expiryDate)}
          </p>
          <p className="mt-1 text-[10px] font-semibold text-[#267E3E] sm:text-xs">
            Active • Skip protection
          </p>
        </div>

        <div className="rounded-2xl border border-[#E9E9EB] bg-white p-3.5 shadow-2xs sm:p-5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#686B78] sm:text-xs">
            <span>Next Meal</span>
            <Clock className="h-4 w-4 shrink-0 text-[#FC8019]" aria-hidden="true" />
          </div>
          {nextScheduled ? (
            <>
              <p className="mt-1.5 truncate text-xs font-extrabold text-[#282C3F] sm:mt-2 sm:text-sm">
                {nextScheduled.messName}
              </p>
              <p className="mt-0.5 truncate text-[10px] text-[#686B78] sm:text-xs">
                {formatDateShort(nextScheduled.date)} • {formatSlotLabel(nextScheduled.slot)}
              </p>
              <Link
                to={`/orders?id=${nextScheduled.id}`}
                className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#FC8019] hover:underline sm:mt-2 sm:text-xs"
              >
                <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                Open QR
              </Link>
            </>
          ) : (
            <p className="mt-2 text-xs text-[#686B78]">No upcoming meals reserved yet.</p>
          )}
        </div>
      </div>

      {/* Smart Demand Distribution Banner */}
      {crowdedMess && balancedMess && (
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#FC8019]/30 bg-[#FFF8F2] p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FC8019] text-white">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-[#282C3F]">
                Smart Demand Tip: {crowdedMess.name} is{' '}
                {Math.round((crowdedMess.slots.lunch.reserved / crowdedMess.slots.lunch.capacity) * 100)}%
                booked for lunch
              </p>
              <p className="mt-0.5 text-xs text-[#686B78]">
                Try <strong>{balancedMess.name}</strong> ({balancedMess.slots.lunch.capacity - balancedMess.slots.lunch.reserved}{' '}
                seats open, {balancedMess.walkMinutes} min walk) and earn a{' '}
                <strong className="text-[#267E3E]">+₹10 wallet reward</strong> automatically.
              </p>
            </div>
          </div>
          <Link
            to={`/mess/${balancedMess.id}`}
            className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-[#FC8019] shadow-2xs ring-1 ring-[#FC8019]/30 hover:bg-[#FFF3E8]"
          >
            Check Menu <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      )}

      {/* 7-Day Meal Calendar */}
      <section className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-extrabold text-[#282C3F]">
              7-Day Meal Calendar
            </h2>
            <p className="text-xs text-[#686B78]">
              Breakfast, Lunch & Dinner schedule — swap, skip, reserve, or scan QR right from each slot.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-[#686B78]">
            <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-[#FC8019]" /> Reserved</span>
            <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-[#267E3E]" /> Redeemed</span>
            <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" /> Swapped</span>
            <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-[#9CA3AF]" /> Skipped</span>
          </div>
        </div>

        <div className="mt-4 space-y-4">
          {weekDates.map((dateStr, dayIdx) => {
            const { weekday, dayNum, month } = formatDateDay(dateStr);
            return (
              <div
                key={dateStr}
                className="rounded-2xl border border-[#E9E9EB] bg-white p-4 shadow-2xs"
              >
                <div className="mb-3 flex items-center justify-between border-b border-[#E9E9EB] pb-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 flex-col items-center justify-center rounded-xl bg-[#FFF3E8] text-[#FC8019]">
                      <span className="text-[10px] font-bold uppercase leading-none">{weekday}</span>
                      <span className="text-sm font-extrabold leading-tight">{dayNum}</span>
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-[#282C3F]">
                        {dayIdx === 0 ? 'Today' : dayIdx === 1 ? 'Tomorrow' : `${weekday}, ${dayNum} ${month}`}
                      </p>
                      <p className="text-[11px] text-[#686B78]">{dateStr}</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 md:grid-cols-3">
                  {CALENDAR_SLOTS.map((slot) => {
                    const res = getReservationForCell(dateStr, slot);
                    if (!res) {
                      return (
                        <div
                          key={slot}
                          className="flex flex-col justify-between rounded-xl border border-dashed border-[#D4D5D9] bg-[#F7F7F7]/60 p-3.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-[#282C3F]">
                              {formatSlotLabel(slot)}
                            </span>
                            <StatusBadge status="available" />
                          </div>
                          <p className="mt-2 text-xs text-[#686B78]">
                            No meal reserved yet. Use 1 credit at any nearby mess.
                          </p>
                          <button
                            type="button"
                            onClick={() => navigate(`/reserve?date=${dateStr}&slot=${slot}`)}
                            className="mt-3 w-full rounded-lg border border-[#FC8019] bg-white py-2 text-xs font-bold text-[#FC8019] transition hover:bg-[#FC8019] hover:text-white"
                          >
                            Reserve Meal
                          </button>
                        </div>
                      );
                    }

                    const isActionable = res.status === 'reserved' || res.status === 'swapped';

                    return (
                      <div
                        key={slot}
                        className="flex flex-col justify-between rounded-xl border border-[#E9E9EB] bg-white p-3.5"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-extrabold text-[#282C3F]">
                              {formatSlotLabel(slot)}
                            </span>
                            <StatusBadge status={res.status} />
                          </div>
                          <Link
                            to={`/mess/${res.messId}`}
                            className="mt-2 block truncate text-sm font-bold text-[#282C3F] hover:text-[#FC8019]"
                          >
                            {res.messName}
                          </Link>
                          <p className="mt-0.5 line-clamp-1 text-xs text-[#686B78]">{res.dishTitle}</p>
                          {res.swappedFromMessName && (
                            <p className="mt-1 text-[11px] font-medium text-[#1D4ED8]">
                              Swapped from {res.swappedFromMessName}
                            </p>
                          )}
                          {res.skipReason && (
                            <p className="mt-1 text-[11px] text-[#686B78]">{res.skipReason}</p>
                          )}
                        </div>

                        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#E9E9EB] pt-2.5">
                          <Link
                            to={`/mess/${res.messId}`}
                            className="rounded-lg border border-[#E9E9EB] px-2.5 py-1.5 text-[11px] font-semibold text-[#282C3F] hover:border-[#FC8019]"
                          >
                            View Menu
                          </Link>

                          {isActionable && (
                            <>
                              <button
                                type="button"
                                onClick={() => setSwapTarget(res)}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#EFF6FF] px-2.5 py-1.5 text-[11px] font-bold text-[#1D4ED8] hover:bg-[#DBEAFE]"
                              >
                                <ArrowLeftRight className="h-3 w-3" aria-hidden="true" />
                                Swap
                              </button>
                              <button
                                type="button"
                                onClick={() => setSkipTarget(res)}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#FFF3E8] px-2.5 py-1.5 text-[11px] font-bold text-[#FC8019] hover:bg-[#FC8019]/20"
                              >
                                <PauseCircle className="h-3 w-3" aria-hidden="true" />
                                Skip
                              </button>
                              <button
                                type="button"
                                onClick={() => cancelReservation(res.id)}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#FEF2F2] px-2.5 py-1.5 text-[11px] font-bold text-[#E23744] hover:bg-[#FEE2E2]"
                              >
                                <XCircle className="h-3 w-3" aria-hidden="true" />
                                Cancel
                              </button>
                              <Link
                                to={`/orders?id=${res.id}`}
                                className="ml-auto inline-flex items-center gap-1 rounded-lg bg-[#282C3F] px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#FC8019]"
                              >
                                <QrCode className="h-3 w-3" aria-hidden="true" />
                                QR
                              </Link>
                            </>
                          )}

                          {res.status === 'waitlisted' && (
                            <button
                              type="button"
                              onClick={() => cancelReservation(res.id)}
                              className="rounded-lg bg-[#FEF2F2] px-2.5 py-1.5 text-[11px] font-bold text-[#E23744]"
                            >
                              Leave Waitlist
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <SwapMealModal reservation={swapTarget} onClose={() => setSwapTarget(null)} />
      <SkipMealModal reservation={skipTarget} onClose={() => setSkipTarget(null)} />
    </div>
  );
};
