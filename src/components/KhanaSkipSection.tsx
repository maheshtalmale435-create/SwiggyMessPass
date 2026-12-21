import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Sparkles, Zap } from 'lucide-react';

const DAYS = Array.from({ length: 30 }, (_, i) => i + 1);
const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const WEEKEND_DAYS = [6, 7, 13, 14, 20, 21, 27, 28];
const MEAL_VALUE = 75;

export const KhanaSkipSection: React.FC = () => {
  const [selectedDays, setSelectedDays] = useState<number[]>([6, 7, 13, 14]);

  const toggleDay = (day: number) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const allWeekendsSelected = WEEKEND_DAYS.every((d) => selectedDays.includes(d));

  const toggleWeekends = () => {
    if (allWeekendsSelected) {
      setSelectedDays((prev) => prev.filter((d) => !WEEKEND_DAYS.includes(d)));
    } else {
      setSelectedDays((prev) => Array.from(new Set([...prev, ...WEEKEND_DAYS])));
    }
  };

  const mealsSkipped = selectedDays.length;
  const savedAmount = mealsSkipped * MEAL_VALUE;

  return (
    <section className="relative overflow-hidden border-y border-[#FDE2C8] bg-gradient-to-br from-[#FFF8F2] via-[#FFF3E8] to-[#FFEAD5] py-14">
      {/* Subtle Dot Pattern Graphic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage: 'radial-gradient(#FC8019 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Headline + Interactive 30-Day Calendar */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold tracking-wider text-[#FC8019] uppercase shadow-2xs">
              <Zap className="h-3.5 w-3.5 fill-[#FC8019]" aria-hidden="true" />
              Maxx Savings • Zero-Loss Wallet
            </span>

            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#282C3F] sm:text-5xl sm:leading-[1.05]">
              KHANA SKIP.
              <span className="block text-[#FC8019]">PAISA NAHI.</span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#686B78]">
              Regular messes pocket your money when you eat out or go home. MessPass credits every
              skipped meal back to your pass. <strong>Tap the days you won’t eat in:</strong>
            </p>

            {/* Calendar Card */}
            <div className="mt-6 rounded-3xl border-2 border-[#282C3F] bg-white p-5 shadow-[6px_6px_0px_#282C3F]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                <span className="font-display text-xs font-extrabold tracking-wider text-[#282C3F] uppercase">
                  This Month
                </span>
                <button
                  type="button"
                  onClick={toggleWeekends}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] font-extrabold transition ${
                    allWeekendsSelected
                      ? 'bg-[#FC8019] text-white'
                      : 'bg-[#282C3F] text-white hover:bg-[#FC8019]'
                  }`}
                >
                  {allWeekendsSelected ? '✓ Weekends Selected' : 'Going Home on Weekends'}
                </button>
              </div>

              <div className="grid grid-cols-7 gap-2 text-center">
                {WEEKDAYS.map((wd, idx) => (
                  <span key={`${wd}-${idx}`} className="text-[11px] font-bold text-[#686B78]">
                    {wd}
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
                      className={`flex h-9 items-center justify-center rounded-xl border text-xs font-extrabold transition ${
                        active
                          ? 'border-[#FC8019] bg-[#FC8019] text-white shadow-xs'
                          : 'border-[#E9E9EB] bg-[#F7F7F7] text-[#282C3F] hover:border-[#FC8019]'
                      }`}
                    >
                      {day}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Illustrated Gullak / Savings Jar + Live Counter Cards */}
          <div className="flex flex-col items-center lg:col-span-6">
            <div className="relative flex flex-col items-center">
              {/* Animated Meals Counter Pill */}
              <motion.div
                key={mealsSkipped}
                initial={{ scale: 1.2, rotate: -6 }}
                animate={{ scale: 1, rotate: 6 }}
                transition={{ type: 'spring', stiffness: 360, damping: 16 }}
                className="absolute -right-4 top-2 z-10 flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 border-[#282C3F] bg-[#FC8019] text-white shadow-[3px_3px_0px_#282C3F]"
              >
                <span className="font-display text-lg font-extrabold leading-none">
                  {mealsSkipped}
                </span>
                <span className="text-[9px] font-bold uppercase">Meals</span>
              </motion.div>

              {/* Dropping Coin Animation */}
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={`coin-${mealsSkipped}`}
                  initial={{ y: -28, opacity: 0, scale: 0.7 }}
                  animate={{ y: 12, opacity: [0, 1, 0], scale: 1 }}
                  transition={{ duration: 0.55 }}
                  aria-hidden="true"
                  className="mb-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#282C3F] bg-[#FBBF24] text-[10px] font-extrabold text-[#282C3F]"
                >
                  ₹
                </motion.div>
              </AnimatePresence>

              {/* Custom Vector Gullak / Clay Savings Pot */}
              <svg
                width="210"
                height="190"
                viewBox="0 0 210 190"
                fill="none"
                role="img"
                aria-label="MessPass Zero-Loss Gullak Savings Jar"
                className="drop-shadow-md"
              >
                {/* Pot Shadow */}
                <ellipse cx="105" cy="176" rx="68" ry="10" fill="#282C3F" fillOpacity="0.16" />
                {/* Pot Body */}
                <path
                  d="M52 58C35 76 30 105 40 132C49 156 72 170 105 170C138 170 161 156 170 132C180 105 175 76 158 58H52Z"
                  fill="#FFF8F2"
                  stroke="#282C3F"
                  strokeWidth="4"
                />
                {/* Orange Decorative Bands */}
                <path
                  d="M39 95C62 103 148 103 171 95"
                  stroke="#FC8019"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M42 126C68 134 142 134 168 126"
                  stroke="#FC8019"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                {/* Pot Rim */}
                <ellipse
                  cx="105"
                  cy="48"
                  rx="56"
                  ry="16"
                  fill="#FFFFFF"
                  stroke="#282C3F"
                  strokeWidth="4"
                />
                {/* Coin Slot */}
                <rect x="82" y="44" width="46" height="7" rx="3.5" fill="#282C3F" />
                {/* Stacked Coins Next to Pot */}
                <ellipse cx="46" cy="166" rx="14" ry="5" fill="#FBBF24" stroke="#282C3F" strokeWidth="2.5" />
                <ellipse cx="46" cy="160" rx="14" ry="5" fill="#FDE68A" stroke="#282C3F" strokeWidth="2.5" />
                <ellipse cx="64" cy="170" rx="14" ry="5" fill="#FBBF24" stroke="#282C3F" strokeWidth="2.5" />
              </svg>
            </div>

            {/* Comparison Cards */}
            <div className="mt-4 grid w-full max-w-md grid-cols-2 gap-3.5">
              <div className="rounded-2xl border border-[#E9E9EB] bg-white p-4 shadow-xs">
                <span className="text-[10px] font-bold tracking-wider text-[#686B78] uppercase">
                  Regular Mess
                </span>
                <p className="font-display mt-1 text-2xl font-extrabold text-[#686B78] line-through">
                  ₹{savedAmount.toLocaleString('en-IN')}
                </p>
                <span className="mt-1 block text-xs font-bold text-[#E23744]">lost forever</span>
              </div>

              <div className="rounded-2xl border-2 border-[#282C3F] bg-[#282C3F] p-4 text-white shadow-[4px_4px_0px_#FC8019]">
                <span className="text-[10px] font-bold tracking-wider text-white/70 uppercase">
                  MessPass Wallet
                </span>
                <motion.p
                  key={savedAmount}
                  initial={{ scale: 1.15 }}
                  animate={{ scale: 1 }}
                  className="font-display mt-1 text-2xl font-extrabold text-[#FC8019]"
                >
                  +₹{savedAmount.toLocaleString('en-IN')}
                </motion.p>
                <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#4ADE80]">
                  <Check className="h-3.5 w-3.5" /> saved in your pass
                </span>
              </div>
            </div>

            <Link
              to="/plans"
              className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-[#282C3F] bg-[#FC8019] px-7 py-3.5 text-xs font-extrabold tracking-wide text-white uppercase shadow-[4px_4px_0px_#282C3F] transition hover:-translate-y-0.5 hover:bg-[#E56E0C]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Start Saving Today
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
