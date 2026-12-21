import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calculator, Leaf, TrendingDown } from 'lucide-react';

export const SavingsCalculator: React.FC = () => {
  const [skippedMeals, setSkippedMeals] = useState(6);
  const [deliveryReplaced, setDeliveryReplaced] = useState(10);

  const traditionalWasted = skippedMeals * 75;
  const deliverySaved = deliveryReplaced * (180 - 62);
  const totalMonthlySaved = traditionalWasted + deliverySaved;

  return (
    <section className="border-y border-[#E9E9EB] bg-[#F7F7F7] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF3] px-3 py-1 text-xs font-bold text-[#267E3E]">
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              Monthly Savings Calculator
            </span>
            <h2 className="font-display mt-3 text-2xl font-extrabold text-[#282C3F] sm:text-3xl">
              See How Much You Save Every Semester
            </h2>
            <p className="mt-2 text-sm text-[#686B78]">
              Adjust your monthly routine to compare MessPass against locked messes and ₹180 food-delivery orders.
            </p>

            <div className="mt-6 space-y-5 rounded-2xl border border-[#E9E9EB] bg-white p-5">
              <div>
                <div className="flex justify-between text-xs font-bold">
                  <label htmlFor="calc-skip">Meals skipped / travelling home per month</label>
                  <span className="text-[#FC8019]">{skippedMeals} meals</span>
                </div>
                <input
                  id="calc-skip"
                  type="range"
                  min={0}
                  max={16}
                  value={skippedMeals}
                  onChange={(e) => setSkippedMeals(Number(e.target.value))}
                  className="mt-2 w-full accent-[#FC8019]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold">
                  <label htmlFor="calc-deliv">₹180 food-delivery orders replaced with MessPass</label>
                  <span className="text-[#FC8019]">{deliveryReplaced} orders</span>
                </div>
                <input
                  id="calc-deliv"
                  type="range"
                  min={0}
                  max={24}
                  value={deliveryReplaced}
                  onChange={(e) => setDeliveryReplaced(Number(e.target.value))}
                  className="mt-2 w-full accent-[#FC8019]"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <motion.div
              key={totalMonthlySaved}
              initial={{ scale: 0.97 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="rounded-3xl bg-[#282C3F] p-6 text-white shadow-lg sm:col-span-2"
            >
              <div className="flex items-center justify-between text-xs font-bold text-white/75">
                <span>ESTIMATED MONTHLY SAVINGS (DEMO)</span>
                <TrendingDown className="h-4 w-4 text-[#FC8019]" />
              </div>
              <p className="font-display mt-2 text-4xl font-extrabold text-[#FC8019]">
                ₹{totalMonthlySaved.toLocaleString('en-IN')}
                <span className="ml-2 text-sm font-semibold text-white/80">/ month</span>
              </p>
              <p className="mt-1 text-xs text-white/75">
                That’s ~₹{(totalMonthlySaved * 4).toLocaleString('en-IN')} saved per college semester!
              </p>
            </motion.div>

            <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
              <p className="text-xs font-semibold text-[#686B78]">Forfeited Credits Saved</p>
              <p className="font-display mt-1.5 text-2xl font-extrabold text-[#267E3E]">
                ₹{traditionalWasted.toLocaleString('en-IN')}
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#686B78]">
                <Leaf className="h-3.5 w-3.5 text-[#267E3E]" /> {skippedMeals} meals not wasted
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#E9E9EB] bg-white p-5">
              <div>
                <p className="text-xs font-semibold text-[#686B78]">Delivery Spend Cut</p>
                <p className="font-display mt-1.5 text-2xl font-extrabold text-[#282C3F]">
                  ₹{deliverySaved.toLocaleString('en-IN')}
                </p>
              </div>
              <Link
                to="/plans"
                className="mt-3 inline-block text-xs font-bold text-[#FC8019] hover:underline"
              >
                Pick a Pass Now →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
