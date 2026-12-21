import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, CalendarCheck, CheckCircle2, ShieldCheck, Sparkles, Utensils } from 'lucide-react';

const PRESET_MODES = [
  { id: 'weekends', label: 'Weekends Home', days: [6, 7, 13, 14, 20, 21, 27, 28] },
  { id: 'exams', label: 'Exam Break (5d)', days: [10, 11, 12, 13, 14] },
  { id: 'light', label: 'Occasional Outings', days: [5, 12, 19, 26] },
];

const DAYS = Array.from({ length: 28 }, (_, i) => i + 1);
const MEAL_CREDIT_VALUE = 75;
const DELIVERY_REPLACE_SAVINGS = 115; // ₹180 delivery vs ~₹65 pass meal

export const CreditProtectionSection: React.FC = () => {
  const [selectedDays, setSelectedDays] = useState<number[]>([6, 7, 13, 14]);
  const [deliveryReplaced, setDeliveryReplaced] = useState<number>(8);

  const toggleDay = (day: number) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const skippedCount = selectedDays.length;
  const skipSavings = skippedCount * MEAL_CREDIT_VALUE;
  const deliverySavings = deliveryReplaced * DELIVERY_REPLACE_SAVINGS;
  const totalSavings = skipSavings + deliverySavings;
  const ringProgress = Math.min(1, totalSavings / 4500);

  return (
    <section className="border-y border-[#E9E9EB] bg-[#F7F7F7] py-8 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left: Original Swiggy-Style Skip & Savings Planner */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3E8] px-3 py-1 text-xs font-bold text-[#FC8019]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Skip Protection &amp; Savings Estimator
            </span>

            <h2 className="font-display mt-2.5 text-xl font-extrabold tracking-tight text-[#282C3F] sm:mt-3 sm:text-3xl">
              Skip a Meal, Keep Every Rupee.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#686B78]">
              Traditional hostel messes forfeit your money when you travel or eat out. Tap days
              you’ll skip below and adjust delivery orders replaced to preview your monthly MessPass savings.
            </p>

            <div className="mt-5 rounded-2xl border border-[#E9E9EB] bg-white p-4 shadow-2xs sm:p-5">
              {/* Quick Presets */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E9EB] pb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#282C3F]">
                  <CalendarCheck className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
                  Tap Skip Days (4 Weeks)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_MODES.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedDays(p.days)}
                      className="rounded-full border border-[#E9E9EB] bg-[#F7F7F7] px-2.5 py-1 text-[11px] font-semibold text-[#282C3F] transition hover:border-[#FC8019] hover:text-[#FC8019]"
                    >
                      {p.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSelectedDays([])}
                    className="rounded-full px-2 py-1 text-[11px] font-semibold text-[#686B78] hover:text-[#E23744]"
                  >
                    Clear
                  </button>
                </div>
              </div>

              {/* 4-Week Compact Grid */}
              <div className="mt-3.5 grid grid-cols-7 gap-1.5 sm:gap-2">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                  <span key={`${d}-${i}`} className="text-center text-[10px] font-bold text-[#686B78]">
                    {d}
                  </span>
                ))}
                {DAYS.map((day) => {
                  const active = selectedDays.includes(day);
                  return (
                    <motion.button
                      key={day}
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      onClick={() => toggleDay(day)}
                      aria-pressed={active}
                      className={`flex h-8 items-center justify-center rounded-lg text-xs font-bold transition sm:h-9 ${
                        active
                          ? 'bg-[#FC8019] text-white shadow-2xs'
                          : 'bg-[#F7F7F7] text-[#282C3F] hover:bg-[#FFF3E8] hover:text-[#FC8019]'
                      }`}
                    >
                      {day}
                    </motion.button>
                  );
                })}
              </div>

              {/* Delivery Replacement Slider */}
              <div className="mt-4 border-t border-[#E9E9EB] pt-4">
                <div className="flex items-center justify-between text-xs font-bold">
                  <label htmlFor="replace-delivery" className="text-[#282C3F]">
                    ₹180 food-delivery orders replaced with MessPass
                  </label>
                  <span className="text-[#FC8019]">{deliveryReplaced} meals</span>
                </div>
                <input
                  id="replace-delivery"
                  type="range"
                  min={0}
                  max={20}
                  value={deliveryReplaced}
                  onChange={(e) => setDeliveryReplaced(Number(e.target.value))}
                  className="mt-2 w-full accent-[#FC8019]"
                />
              </div>
            </div>
          </div>

          {/* Right: Swiggy-Native Animated Savings Summary Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E9E9EB] bg-white p-4 shadow-md sm:rounded-3xl sm:p-8">
              <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF3] px-2.5 py-0.5 text-[11px] font-bold text-[#267E3E]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Estimated Monthly Value
                  </span>
                  <motion.p
                    key={totalSavings}
                    initial={{ scale: 0.94, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="font-display mt-2 text-4xl font-extrabold text-[#282C3F]"
                  >
                    ₹{totalSavings.toLocaleString('en-IN')}
                    <span className="ml-1.5 text-sm font-semibold text-[#686B78]">/ month</span>
                  </motion.p>
                  <p className="mt-1 text-xs text-[#686B78]">
                    Up to <strong className="text-[#267E3E]">₹{(totalSavings * 4).toLocaleString('en-IN')}</strong> saved per semester
                  </p>
                </div>

                {/* Animated Circular Progress Ring */}
                <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
                  <svg width="112" height="112" viewBox="0 0 112 112" className="-rotate-90" aria-hidden="true">
                    <circle cx="56" cy="56" r="46" fill="none" stroke="#FFF3E8" strokeWidth="10" />
                    <motion.circle
                      cx="56"
                      cy="56"
                      r="46"
                      fill="none"
                      stroke="#FC8019"
                      strokeWidth="10"
                      strokeLinecap="round"
                      animate={{ pathLength: ringProgress }}
                      transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="font-display block text-lg font-extrabold text-[#282C3F]">
                      {skippedCount}
                    </span>
                    <span className="text-[10px] font-bold text-[#686B78] uppercase">
                      Skips Saved
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean Swiggy-Style Itemized Breakdown */}
              <div className="mt-6 space-y-2.5 rounded-2xl bg-[#F7F7F7] p-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[#686B78]">
                    <CheckCircle2 className="h-4 w-4 text-[#267E3E]" aria-hidden="true" />
                    Skipped meal credits retained ({skippedCount} × ₹{MEAL_CREDIT_VALUE})
                  </span>
                  <strong className="text-[#267E3E]">+₹{skipSavings.toLocaleString('en-IN')}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[#686B78]">
                    <Utensils className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
                    Delivery spend replaced ({deliveryReplaced} orders)
                  </span>
                  <strong className="text-[#282C3F]">+₹{deliverySavings.toLocaleString('en-IN')}</strong>
                </div>
                <div className="flex items-center justify-between border-t border-[#E9E9EB] pt-2.5 text-sm font-extrabold">
                  <span className="text-[#282C3F]">Regular Mess Loss Avoided</span>
                  <span className="text-[#FC8019]">₹{totalSavings.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/plans"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#FC8019] px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#E56E0C]"
                >
                  Choose a Meal Pass
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/subscription"
                  className="inline-flex flex-1 items-center justify-center rounded-xl border border-[#E9E9EB] bg-white px-5 py-3 text-xs font-bold text-[#282C3F] transition hover:border-[#FC8019] hover:text-[#FC8019]"
                >
                  Try Meal Calendar
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
