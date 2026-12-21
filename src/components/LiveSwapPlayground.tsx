import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeftRight, CheckCircle2, PauseCircle, QrCode, RotateCcw, Sparkles } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';

const DEMO_SLOTS = [
  {
    id: 'moms',
    mess: "Mom's Kitchen Alandi",
    area: 'Dehu Phata • 3 min walk',
    dish: 'Rajma Masala, 4 Ghee Phulkas, Jeera Rice & Raita',
    image: '/images/north-indian.jpg',
    tag: 'Pure Veg • 96% Hygiene',
    badge: 'Reserved',
  },
  {
    id: 'ratna',
    mess: 'Ratnaprabha Upahargruh',
    area: 'Vishweshwar Nagar • 4 min walk',
    dish: 'Puneri Misal Thali, Varan Bhaat & Solkadhi',
    image: '/images/regional-thali.jpg',
    tag: 'Pure Veg • ₹0 Swap Fee',
    badge: 'Swapped',
  },
  {
    id: 'sangita',
    mess: "Sangita's Homestyle Tiffin",
    area: 'Alandi-Moshi Rd • 9 min walk',
    dish: 'Tandoori Paneer Millet Bowl (38g Protein)',
    image: '/images/healthy-bowl.jpg',
    tag: 'High Protein • 98% Hygiene',
    badge: 'Swapped',
  },
];

export const LiveSwapPlayground: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [skipped, setSkipped] = useState(false);
  const [credits, setCredits] = useState(34);

  const current = DEMO_SLOTS[index];

  const handleSwap = () => {
    setSkipped(false);
    setIndex((prev) => (prev + 1) % DEMO_SLOTS.length);
  };

  const handleSkip = () => {
    if (skipped) {
      setSkipped(false);
      setCredits(34);
    } else {
      setSkipped(true);
      setCredits(35);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="overflow-hidden rounded-2xl border border-[#E9E9EB] bg-gradient-to-br from-[#FFF8F2] via-white to-[#F7F7F7] p-4 shadow-xs sm:rounded-3xl sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3E8] px-3 py-1 text-xs font-bold text-[#FC8019]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Interactive Demo — Try It Right Here
            </span>
            <h2 className="font-display mt-2.5 text-xl font-extrabold text-[#282C3F] sm:mt-3 sm:text-3xl">
              Swap Kitchens or Skip Meals in One Tap
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#686B78]">
              Bored of tonight’s menu? Tap <strong>Swap Meal</strong> to switch to another verified
              mess nearby. Heading out with friends? Tap <strong>Skip &amp; Save Credit</strong>{' '}
              before cutoff so your money is never wasted.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleSwap}
                className="inline-flex items-center gap-2 rounded-xl bg-[#FC8019] px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-[#E56E0C]"
              >
                <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                Swap Today’s Mess
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleSkip}
                className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-xs font-bold transition ${
                  skipped
                    ? 'border-[#267E3E] bg-[#ECFDF3] text-[#267E3E]'
                    : 'border-[#282C3F] bg-white text-[#282C3F] hover:border-[#FC8019] hover:text-[#FC8019]'
                }`}
              >
                {skipped ? (
                  <>
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Undo Skip (Credit Saved!)
                  </>
                ) : (
                  <>
                    <PauseCircle className="h-4 w-4" aria-hidden="true" />
                    Skip &amp; Save +1 Credit
                  </>
                )}
              </motion.button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-[#686B78]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#267E3E]">
                <CheckCircle2 className="h-4 w-4" /> ₹0 Swap Fee on Same-Tier Messes
              </span>
              <Link to="/subscription" className="font-bold text-[#FC8019] hover:underline">
                Open Full 7-Day Calendar →
              </Link>
            </div>
          </div>

          {/* Right Animated Phone / Pass Card */}
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-md rounded-3xl border border-[#E9E9EB] bg-white p-5 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#E9E9EB] pb-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FC8019] text-white">
                    <QrCode className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-[#282C3F]">Today’s Lunch Slot</p>
                    <p className="text-[11px] text-[#686B78]">12:00 PM – 2:45 PM</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-bold text-[#686B78] uppercase">Pass Balance</span>
                  <motion.p
                    key={credits}
                    initial={{ scale: 1.25, color: '#267E3E' }}
                    animate={{ scale: 1, color: '#FC8019' }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    className="font-display text-lg font-extrabold"
                  >
                    {credits} Credits
                  </motion.p>
                </div>
              </div>

              <div className="mt-4 min-h-[152px]">
                <AnimatePresence mode="wait">
                  {skipped ? (
                    <motion.div
                      key="skipped-state"
                      initial={{ opacity: 0, y: 14, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -14, scale: 0.97 }}
                      transition={{ duration: 0.28 }}
                      className="flex h-[152px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#267E3E] bg-[#ECFDF3]/70 p-5 text-center"
                    >
                      <CheckCircle2 className="h-8 w-8 text-[#267E3E]" />
                      <p className="mt-2 text-sm font-extrabold text-[#282C3F]">
                        Lunch Skipped Before Cutoff!
                      </p>
                      <p className="mt-1 text-xs text-[#267E3E]">
                        +1 meal credit saved back to your pass. Seat released to waitlist.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="flex gap-4 rounded-2xl border border-[#E9E9EB] bg-[#F7F7F7] p-3.5"
                    >
                      <img
                        src={assetUrl(current.image)}
                        alt={current.mess}
                        className="h-28 w-28 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                            current.badge === 'Swapped'
                              ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                              : 'bg-[#FFF3E8] text-[#FC8019]'
                          }`}
                        >
                          {current.badge}
                        </span>
                        <h3 className="mt-1.5 truncate text-sm font-extrabold text-[#282C3F]">
                          {current.mess}
                        </h3>
                        <p className="text-[11px] text-[#686B78]">{current.area}</p>
                        <p className="mt-1.5 line-clamp-2 text-xs font-medium text-[#282C3F]">
                          {current.dish}
                        </p>
                        <p className="mt-1.5 text-[10px] font-bold text-[#267E3E]">{current.tag}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
