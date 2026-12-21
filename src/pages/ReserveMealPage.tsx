import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Clock, MapPin, ShieldAlert, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { MealSlot } from '../types';
import { formatDateShort, formatSlotLabel, getOffsetDate } from '../utils/format';
import { VegBadge } from '../components/VegBadge';

export const ReserveMealPage: React.FC = () => {
  const { state, reserveMeal } = useApp();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [selectedDate, setSelectedDate] = useState<string>(
    () => searchParams.get('date') || getOffsetDate(0)
  );
  const [selectedSlot, setSelectedSlot] = useState<MealSlot>(() => {
    const s = searchParams.get('slot') as MealSlot | null;
    return s && ['breakfast', 'lunch', 'snacks', 'dinner'].includes(s) ? s : 'lunch';
  });
  const highlightedMessId = searchParams.get('messId');
  const [confirmedResId, setConfirmedResId] = useState<string | null>(null);

  const existingSlotBooking = state.reservations.find(
    (r) =>
      r.date === selectedDate &&
      r.slot === selectedSlot &&
      (r.status === 'reserved' || r.status === 'swapped' || r.status === 'waitlisted' || r.status === 'redeemed')
  );

  const handleBook = async (messId: string, dishTitle?: string) => {
    const res = await reserveMeal({
      messId,
      date: selectedDate,
      slot: selectedSlot,
      dishTitle,
    });
    if (res.ok && res.reservationId) {
      setConfirmedResId(res.reservationId);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-8">
      <div className="flex flex-col justify-between gap-3 border-b border-[#E9E9EB] pb-4 sm:gap-4 sm:pb-6 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-xl font-extrabold text-[#282C3F] sm:text-3xl">
            Meal Reservation System
          </h1>
          <p className="mt-1 text-sm text-[#686B78]">
            Choose your date and meal slot, compare live kitchen capacity, and lock your seat.
          </p>
        </div>
        <div className="rounded-xl bg-[#FFF3E8] px-4 py-2 text-xs font-bold text-[#282C3F]">
          Available Credits: <span className="text-[#FC8019]">{state.subscription.remainingCredits}</span>
        </div>
      </div>

      {/* Step 1 & 2 Controls */}
      <div className="mt-6 grid gap-4 rounded-2xl border border-[#E9E9EB] bg-[#F7F7F7] p-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-extrabold text-[#282C3F] uppercase">1. Select Date</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {[0, 1, 2, 3].map((offset) => {
              const d = getOffsetDate(offset);
              const active = selectedDate === d;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDate(d)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-[#FC8019] text-white shadow-xs'
                      : 'border border-[#E9E9EB] bg-white text-[#282C3F] hover:border-[#FC8019]'
                  }`}
                >
                  {offset === 0 ? 'Today' : offset === 1 ? 'Tomorrow' : formatDateShort(d)}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-xs font-extrabold text-[#282C3F] uppercase">2. Select Meal Slot</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {(['breakfast', 'lunch', 'snacks', 'dinner'] as MealSlot[]).map((slot) => {
              const active = selectedSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-[#282C3F] text-white shadow-xs'
                      : 'border border-[#E9E9EB] bg-white text-[#282C3F] hover:border-[#FC8019]'
                  }`}
                >
                  {formatSlotLabel(slot)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Confirmation or Existing Slot Alert */}
      {confirmedResId && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#267E3E]/30 bg-[#ECFDF3] p-4">
          <div className="flex items-center gap-2.5 text-sm font-bold text-[#267E3E]">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            Reservation confirmed for {formatDateShort(selectedDate)} ({formatSlotLabel(selectedSlot)})!
          </div>
          <button
            type="button"
            onClick={() => navigate(`/orders?id=${confirmedResId}`)}
            className="rounded-xl bg-[#267E3E] px-4 py-2 text-xs font-bold text-white"
          >
            View Digital QR Pass
          </button>
        </div>
      )}

      {existingSlotBooking && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#FC8019]/30 bg-[#FFF3E8] p-4 text-xs">
          <div className="flex items-center gap-2 font-semibold text-[#282C3F]">
            <AlertCircle className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
            You already have <strong>{existingSlotBooking.messName}</strong> ({existingSlotBooking.status})
            for {formatDateShort(selectedDate)} {formatSlotLabel(selectedSlot)}.
          </div>
          <Link
            to="/subscription"
            className="font-bold text-[#FC8019] hover:underline"
          >
            Swap or cancel in My Subscription →
          </Link>
        </div>
      )}

      {/* Mess Capacity Cards */}
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {(state.messes.some((m) => m.campusHub === state.campusHub)
          ? state.messes.filter((m) => m.campusHub === state.campusHub)
          : state.messes
        ).map((mess) => {
          const slot = mess.slots[selectedSlot];
          const available = Math.max(0, slot.capacity - slot.reserved);
          const pct = Math.round((slot.reserved / Math.max(1, slot.capacity)) * 100);
          const slotDishes = state.menuItems.filter(
            (i) => i.messId === mess.id && i.slot === selectedSlot
          );
          const primaryDish = slotDishes[0]?.name ?? mess.todayPreview;
          const isHighlighted = highlightedMessId === mess.id;

          return (
            <div
              key={mess.id}
              className={`flex flex-col justify-between rounded-2xl border bg-white p-5 transition ${
                isHighlighted ? 'border-[#FC8019] ring-2 ring-[#FC8019]/30' : 'border-[#E9E9EB]'
              }`}
            >
              <div>
                <div className="flex items-start gap-3.5">
                  <img
                    src={mess.image}
                    alt={mess.name}
                    className="h-20 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <VegBadge type={mess.isPureVeg ? 'pure-veg' : 'mixed'} />
                        <h2 className="truncate text-base font-extrabold text-[#282C3F]">
                          {mess.name}
                        </h2>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded bg-[#267E3E] px-1.5 py-0.5 text-xs font-bold text-white">
                        <Star className="h-3 w-3 fill-white" />
                        {mess.rating}
                      </span>
                    </div>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-[#686B78]">
                      <MapPin className="h-3.5 w-3.5 text-[#FC8019]" />
                      {mess.area} • {mess.distanceKm} km
                    </p>
                    <p className="mt-2 line-clamp-2 text-xs font-medium text-[#282C3F]">
                      {primaryDish}
                    </p>
                  </div>
                </div>

                {/* Capacity Breakdown */}
                <div className="mt-4 rounded-xl bg-[#F7F7F7] p-3.5">
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div>
                      <span className="block text-[11px] text-[#686B78]">Capacity</span>
                      <strong className="text-sm text-[#282C3F]">{slot.capacity} meals</strong>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#686B78]">Reserved</span>
                      <strong className="text-sm text-[#282C3F]">{slot.reserved}</strong>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#686B78]">Available</span>
                      <strong
                        className={`text-sm ${
                          slot.isClosed || available === 0 ? 'text-[#E23744]' : 'text-[#267E3E]'
                        }`}
                      >
                        {slot.isClosed ? 'Closed' : available}
                      </strong>
                    </div>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#E9E9EB]">
                    <div
                      className={`h-full rounded-full ${
                        available === 0 ? 'bg-[#E23744]' : pct >= 85 ? 'bg-[#FC8019]' : 'bg-[#267E3E]'
                      }`}
                      style={{ width: `${Math.min(100, pct)}%` }}
                    />
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#686B78]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#FC8019]" />
                    Booking deadline: <strong>{slot.cutoffTime}</strong>
                  </span>
                  <span>Free cancel 1 hr before cutoff</span>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2.5 border-t border-[#E9E9EB] pt-4">
                <Link
                  to={`/mess/${mess.id}`}
                  className="rounded-xl border border-[#E9E9EB] px-4 py-2.5 text-xs font-bold text-[#282C3F] hover:border-[#FC8019]"
                >
                  View Menu
                </Link>

                {slot.isClosed ? (
                  <button
                    type="button"
                    disabled
                    className="flex-1 rounded-xl bg-[#E9E9EB] py-2.5 text-xs font-bold text-[#686B78]"
                  >
                    Slot Not Offered
                  </button>
                ) : available === 0 ? (
                  <button
                    type="button"
                    disabled={Boolean(existingSlotBooking)}
                    onClick={() => handleBook(mess.id, primaryDish)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#F59E0B] bg-[#FEF3C7] py-2.5 text-xs font-bold text-[#92400E] hover:bg-[#FDE68A] disabled:opacity-50"
                  >
                    <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                    Full Capacity — Join Waitlist
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={Boolean(existingSlotBooking)}
                    onClick={() => handleBook(mess.id, primaryDish)}
                    className="flex-1 rounded-xl bg-[#FC8019] py-2.5 text-xs font-bold text-white transition hover:bg-[#E56E0C] disabled:cursor-not-allowed disabled:bg-[#D4D5D9]"
                  >
                    Reserve ({mess.creditsPerMeal} Credit)
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
