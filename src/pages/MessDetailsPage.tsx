import React, { useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Heart,
  MapPin,
  ShieldCheck,
  Star,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { MealSlot } from '../types';
import { VegBadge } from '../components/VegBadge';
import { formatSlotLabel, getOffsetDate } from '../utils/format';

const SLOTS: MealSlot[] = ['breakfast', 'lunch', 'snacks', 'dinner'];

export const MessDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, toggleFavoriteMess, reserveMeal } = useApp();

  const [activeSlot, setActiveSlot] = useState<MealSlot>('lunch');
  const [selectedDate, setSelectedDate] = useState<string>(getOffsetDate(0));
  const weeklyDialogRef = useRef<HTMLDialogElement>(null);

  const mess = state.messes.find((m) => m.id === id);

  if (!mess) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-extrabold text-[#282C3F]">Mess Not Found</h1>
        <p className="mt-2 text-sm text-[#686B78]">
          This kitchen may have moved or been updated.
        </p>
        <Link
          to="/explore"
          className="mt-5 inline-block rounded-xl bg-[#FC8019] px-5 py-2.5 text-xs font-bold text-white"
        >
          Back to Explore Messes
        </Link>
      </div>
    );
  }

  const isFav = state.profile.favoriteMessIds.includes(mess.id);
  const slotItems = state.menuItems.filter((item) => item.messId === mess.id && item.slot === activeSlot);
  const slotMeta = mess.slots[activeSlot];
  const seatsLeft = Math.max(0, slotMeta.capacity - slotMeta.reserved);

  const handleReserveDish = async (dishName?: string) => {
    const res = await reserveMeal({
      messId: mess.id,
      date: selectedDate,
      slot: activeSlot,
      dishTitle: dishName,
    });
    if (res.ok && res.status === 'reserved') {
      navigate('/orders');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <Link
        to="/explore"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#686B78] hover:text-[#FC8019]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Explore Messes
      </Link>

      {/* Banner + Info Card */}
      <section className="mt-4 overflow-hidden rounded-3xl border border-[#E9E9EB] bg-white shadow-xs">
        <div className="relative h-56 w-full sm:h-72">
          <img
            src={mess.bannerImage}
            alt={mess.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex flex-col justify-between gap-4 text-white sm:flex-row sm:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#267E3E] px-2.5 py-0.5 text-xs font-bold text-white">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Hygiene {mess.hygieneScore}% • {mess.fssaiNumber}
                </span>
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold backdrop-blur-xs">
                  {mess.isPureVeg ? 'Pure Veg' : 'Veg & Non-Veg'}
                </span>
              </div>
              <h1 className="font-display mt-2 text-2xl font-extrabold sm:text-4xl">{mess.name}</h1>
              <p className="mt-1 text-xs text-white/85 sm:text-sm">{mess.tagline}</p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => toggleFavoriteMess(mess.id)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-3.5 py-2 text-xs font-bold text-[#282C3F] shadow-sm hover:bg-white"
              >
                <Heart
                  className={`h-4 w-4 ${isFav ? 'fill-[#E23744] text-[#E23744]' : 'text-[#686B78]'}`}
                />
                {isFav ? 'Favorited' : 'Add to Favorites'}
              </button>
              <button
                type="button"
                onClick={() => weeklyDialogRef.current?.showModal()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FC8019] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#E56E0C]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                View Weekly Menu
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-3 rounded-2xl bg-[#F7F7F7] p-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#267E3E] text-white">
              <Star className="h-5 w-5 fill-white" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-[#282C3F]">
                {mess.rating} / 5.0
              </p>
              <p className="text-xs text-[#686B78]">{mess.reviewCount} verified student reviews</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-[#F7F7F7] p-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#FC8019]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-[#282C3F]">
                {mess.distanceKm} km ({mess.walkMinutes} min)
              </p>
              <p className="truncate text-xs text-[#686B78]">{mess.area}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-[#F7F7F7] p-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#FC8019]">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-[#282C3F]">{mess.operatingHours}</p>
              <p className="text-xs text-[#686B78]">{mess.cuisines.join(', ')}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-[#F7F7F7] p-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-[#282C3F]">
                Compatible: {mess.compatiblePlans.map((p) => p.toUpperCase()).join(', ')}
              </p>
              <p className="text-xs text-[#686B78]">
                {mess.creditsPerMeal} credit or ₹{mess.pricePerMeal} / meal
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section + Booking Strip */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {/* Meal Slot Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E9E9EB]">
            <div role="tablist" aria-label="Daily meal slots" className="flex gap-2 overflow-x-auto no-scrollbar">
              {SLOTS.map((slot) => {
                const selected = activeSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    role="tab"
                    id={`tab-${slot}`}
                    aria-selected={selected}
                    onClick={() => setActiveSlot(slot)}
                    className={`relative whitespace-nowrap px-4 py-3 text-sm font-bold transition ${
                      selected ? 'text-[#FC8019]' : 'text-[#686B78] hover:text-[#282C3F]'
                    }`}
                  >
                    {formatSlotLabel(slot)}
                    {selected && (
                      <motion.span
                        layoutId="mess-tab-underline"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className="absolute inset-x-0 bottom-0 h-[3px] bg-[#FC8019]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pb-2">
              <label htmlFor="detail-date" className="mr-2 text-xs font-semibold text-[#686B78]">
                Date:
              </label>
              <select
                id="detail-date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="rounded-xl border border-[#E9E9EB] bg-white px-3 py-1.5 text-xs font-bold text-[#282C3F]"
              >
                <option value={getOffsetDate(0)}>Today</option>
                <option value={getOffsetDate(1)}>Tomorrow</option>
                <option value={getOffsetDate(2)}>Day After Tomorrow</option>
              </select>
            </div>
          </div>

          {/* Slot Capacity Banner */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E9E9EB] bg-[#F7F7F7] p-4">
            <div>
              <p className="text-xs font-bold text-[#282C3F]">
                {formatSlotLabel(activeSlot)} Serving: {slotMeta.servingHours}
              </p>
              <p className="mt-0.5 text-xs text-[#686B78]">
                Booking cutoff: <strong>{slotMeta.cutoffTime}</strong> •{' '}
                {slotMeta.isClosed
                  ? 'Slot closed at this kitchen'
                  : seatsLeft > 0
                    ? `${seatsLeft} of ${slotMeta.capacity} seats available`
                    : 'Full capacity — Waitlist available'}
              </p>
            </div>
            <button
              type="button"
              disabled={slotMeta.isClosed}
              onClick={() => handleReserveDish(slotItems[0]?.name)}
              className="rounded-xl bg-[#FC8019] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#E56E0C] disabled:cursor-not-allowed disabled:bg-[#D4D5D9]"
            >
              {slotMeta.isClosed
                ? 'Slot Closed'
                : seatsLeft === 0
                  ? 'Join Waitlist'
                  : `Reserve ${formatSlotLabel(activeSlot)}`}
            </button>
          </div>

          {/* Menu Items List */}
          <div role="tabpanel" aria-labelledby={`tab-${activeSlot}`} className="mt-5 space-y-4">
            {slotItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D4D5D9] p-8 text-center">
                <p className="text-sm font-bold text-[#282C3F]">
                  Standard rotating {formatSlotLabel(activeSlot)} thali served
                </p>
                <p className="mt-1 text-xs text-[#686B78]">
                  Check Weekly Menu above for day-wise rotation or reserve this slot directly.
                </p>
              </div>
            ) : (
              slotItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-2xl border border-[#E9E9EB] bg-white p-4 transition hover:shadow-sm sm:flex-row sm:items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-28 w-full shrink-0 rounded-xl object-cover sm:w-36"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <VegBadge type={item.dietary} />
                      <h3 className="text-base font-bold text-[#282C3F]">{item.name}</h3>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#686B78]">{item.description}</p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs">
                      <span className="font-extrabold text-[#282C3F]">₹{item.price}</span>
                      <span className="rounded-full bg-[#FFF3E8] px-2.5 py-0.5 font-bold text-[#FC8019]">
                        {item.credits} MessPass Credit
                      </span>
                      {item.calories && (
                        <span className="text-[#686B78]">• {item.calories}</span>
                      )}
                      {!item.available && (
                        <span className="font-bold text-[#E23744]">Currently Sold Out</span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!item.available || slotMeta.isClosed}
                    onClick={() => handleReserveDish(item.name)}
                    className="shrink-0 rounded-xl border border-[#FC8019] bg-white px-4 py-2.5 text-xs font-bold text-[#FC8019] transition hover:bg-[#FC8019] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {seatsLeft === 0 ? 'Join Waitlist' : 'Reserve Meal'}
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Hygiene & Student Reviews */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#282C3F]">
              <ShieldCheck className="h-5 w-5 text-[#267E3E]" aria-hidden="true" />
              Hygiene & Kitchen Verification
            </div>
            <div className="mt-4 space-y-2.5 text-xs text-[#686B78]">
              <div className="flex justify-between">
                <span>Monthly Kitchen Audit</span>
                <strong className="text-[#267E3E]">{mess.hygieneScore}% Passed</strong>
              </div>
              <div className="flex justify-between">
                <span>FSSAI Registration</span>
                <strong className="text-[#282C3F]">{mess.fssaiNumber}</strong>
              </div>
              <div className="flex justify-between">
                <span>RO Drinking Water</span>
                <strong className="text-[#267E3E]">Verified</strong>
              </div>
              <div className="flex justify-between">
                <span>Address</span>
                <span className="max-w-[180px] text-right text-[#282C3F]">{mess.address}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
            <h2 className="text-sm font-extrabold text-[#282C3F]">Student Reviews</h2>
            <div className="mt-4 space-y-4">
              {mess.reviews.map((rev) => (
                <div key={rev.id} className="border-b border-[#E9E9EB] pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#282C3F]">{rev.studentName}</span>
                    <span className="inline-flex items-center gap-1 rounded bg-[#267E3E] px-1.5 py-0.5 text-[10px] font-bold text-white">
                      ★ {rev.rating}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#686B78]">
                    {rev.college} • {rev.mealTag} • {rev.date}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#282C3F]">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Weekly Menu Dialog */}
      <dialog
        ref={weeklyDialogRef}
        aria-labelledby="weekly-menu-title"
        className="w-full max-w-3xl rounded-2xl shadow-2xl"
      >
        <div className="max-h-[85dvh] overflow-y-auto rounded-2xl bg-white p-6 text-[#282C3F]">
          <div className="flex items-center justify-between border-b border-[#E9E9EB] pb-4">
            <div>
              <h1 id="weekly-menu-title" className="text-lg font-extrabold">
                {mess.name} — Weekly Menu Rotation
              </h1>
              <p className="text-xs text-[#686B78]">Subject to seasonal vegetable availability</p>
            </div>
            <button
              type="button"
              onClick={() => weeklyDialogRef.current?.close()}
              aria-label="Close weekly menu"
              className="rounded-lg p-1.5 text-[#686B78] hover:bg-[#F7F7F7]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="table-wrapper mt-4" tabIndex={0} role="region" aria-label="Weekly schedule">
            <table className="w-full min-w-[600px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#E9E9EB] bg-[#F7F7F7] text-[#686B78]">
                  <th className="p-3 font-bold">Day</th>
                  <th className="p-3 font-bold">Breakfast</th>
                  <th className="p-3 font-bold">Lunch</th>
                  <th className="p-3 font-bold">Snacks</th>
                  <th className="p-3 font-bold">Dinner</th>
                </tr>
              </thead>
              <tbody>
                {mess.weeklyMenu.map((row) => (
                  <tr key={row.day} className="border-b border-[#E9E9EB]">
                    <th className="p-3 font-extrabold text-[#FC8019]">{row.day}</th>
                    <td className="p-3">{row.breakfast}</td>
                    <td className="p-3 font-medium">{row.lunch}</td>
                    <td className="p-3 text-[#686B78]">{row.snacks}</td>
                    <td className="p-3 font-medium">{row.dinner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </dialog>
    </div>
  );
};
