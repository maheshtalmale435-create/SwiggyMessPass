import React, { useState } from 'react';
import { Check, Info, ShieldCheck, Sparkles } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../data/mockData';
import { useApp } from '../context/AppContext';
import type { MealSlot } from '../types';
import { formatSlotLabel } from '../utils/format';

export const SubscriptionPlansPage: React.FC = () => {
  const { state, openCheckout } = useApp();

  const [customCredits, setCustomCredits] = useState(24);
  const [customValidity, setCustomValidity] = useState(21);
  const [customSlots, setCustomSlots] = useState<MealSlot[]>(['lunch', 'dinner']);

  const customPrice = Math.round(customCredits * 68);

  const toggleCustomSlot = (slot: MealSlot) => {
    setCustomSlots((prev) => {
      if (prev.includes(slot)) {
        return prev.length > 1 ? prev.filter((s) => s !== slot) : prev;
      }
      return [...prev, slot];
    });
  };

  const handleSubscribe = (planId: 'weekly' | 'monthly' | 'custom') => {
    const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId) ?? SUBSCRIPTION_PLANS[1];
    const credits = planId === 'custom' ? customCredits : plan.credits;
    const validity = planId === 'custom' ? customValidity : plan.validityDays;
    const amount = planId === 'custom' ? customPrice : plan.price;

    openCheckout({
      kind: 'subscription',
      planId,
      customCredits,
      customValidityDays: customValidity,
      customSlots,
      amount,
      title: `Checkout — ${plan.name}`,
      subtitle: `${credits} meal credits • Valid for ${validity} days across participating messes`,
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3E8] px-3 py-1 text-[11px] font-bold text-[#FC8019] sm:text-xs">
          <Info className="h-3.5 w-3.5" aria-hidden="true" />
          Demo Pricing • Simulated Subscription Checkout
        </span>
        <h1 className="font-display mt-2.5 text-2xl font-extrabold text-[#282C3F] sm:mt-3 sm:text-4xl">
          Flexible Meal Plans Built for Campus Life
        </h1>
        <p className="mt-2 text-sm text-[#686B78]">
          Pay per meal credit — not for locked 30-day monotony. 1 credit = 1 standard thali or bowl
          at any compatible partner mess (no unlimited meals or extra parcel claims).
        </p>
      </div>

      {/* Three Plans Grid */}
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isPopular = plan.id === 'monthly';
          const isCustom = plan.id === 'custom';
          const isCurrent = state.subscription.planId === plan.id;

          const displayPrice = isCustom ? customPrice : plan.price;
          const displayCredits = isCustom ? customCredits : plan.credits;
          const displayDays = isCustom ? customValidity : plan.validityDays;
          const perMeal = Math.round(displayPrice / displayCredits);

          return (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-3xl border bg-white p-6 transition ${
                isPopular
                  ? 'border-[#FC8019] shadow-[0_14px_34px_rgba(252,128,25,0.14)] ring-1 ring-[#FC8019]'
                  : 'border-[#E9E9EB] shadow-xs'
              }`}
            >
              {plan.badge && (
                <span
                  className={`absolute -top-3 right-6 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-extrabold text-white ${
                    isPopular ? 'bg-[#FC8019]' : 'bg-[#282C3F]'
                  }`}
                >
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {plan.badge}
                </span>
              )}

              <div>
                <h2 className="font-display text-xl font-extrabold text-[#282C3F]">{plan.name}</h2>
                <p className="mt-1 text-xs text-[#686B78]">{plan.subtitle}</p>
              </div>

              <div className="mt-5 border-y border-[#E9E9EB] py-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-3xl font-extrabold text-[#282C3F]">
                    ₹{displayPrice.toLocaleString('en-IN')}
                  </span>
                  {plan.originalPrice && (
                    <span className="text-sm text-[#686B78] line-through">
                      ₹{plan.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                  <span className="rounded bg-[#ECFDF3] px-2 py-0.5 text-[11px] font-bold text-[#267E3E]">
                    ~₹{perMeal}/meal (demo)
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-[#282C3F]">
                  {displayCredits} meal credits • Valid for {displayDays} days
                </p>
              </div>

              {/* Interactive Custom Pass Builder */}
              {isCustom && (
                <div className="mt-4 space-y-4 rounded-2xl bg-[#F7F7F7] p-4">
                  <div>
                    <div className="flex justify-between text-xs font-bold">
                      <label htmlFor="custom-credits">Meal Credits</label>
                      <span className="text-[#FC8019]">{customCredits} meals</span>
                    </div>
                    <input
                      id="custom-credits"
                      type="range"
                      min={10}
                      max={60}
                      step={2}
                      value={customCredits}
                      onChange={(e) => setCustomCredits(Number(e.target.value))}
                      className="mt-1.5 w-full accent-[#FC8019]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold">
                      <label htmlFor="custom-validity">Validity Window</label>
                      <span className="text-[#FC8019]">{customValidity} days</span>
                    </div>
                    <input
                      id="custom-validity"
                      type="range"
                      min={10}
                      max={45}
                      step={1}
                      value={customValidity}
                      onChange={(e) => setCustomValidity(Number(e.target.value))}
                      className="mt-1.5 w-full accent-[#FC8019]"
                    />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-[#282C3F]">Eligible Meal Slots</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {(['breakfast', 'lunch', 'snacks', 'dinner'] as MealSlot[]).map((slot) => {
                        const checked = customSlots.includes(slot);
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => toggleCustomSlot(slot)}
                            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                              checked
                                ? 'bg-[#FC8019] text-white'
                                : 'border border-[#E9E9EB] bg-white text-[#686B78]'
                            }`}
                          >
                            {formatSlotLabel(slot)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              <ul className="mt-5 flex-1 space-y-2.5">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-xs text-[#282C3F]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#267E3E]" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl bg-[#F7F7F7] p-3 text-[11px] text-[#686B78]">
                <strong className="text-[#282C3F]">Skip Policy: </strong>
                {plan.skipPolicy}
              </div>

              <button
                type="button"
                onClick={() => handleSubscribe(plan.id)}
                className={`mt-5 w-full rounded-xl py-3 text-sm font-bold transition ${
                  isPopular
                    ? 'bg-[#FC8019] text-white hover:bg-[#E56E0C]'
                    : 'bg-[#282C3F] text-white hover:bg-[#FC8019]'
                }`}
              >
                {isCurrent ? `Add ${displayCredits} Credits (Demo)` : `Subscribe to ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>

      {/* Transparent Policy Callout */}
      <div
        id="faq"
        className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E9E9EB] bg-[#F7F7F7] p-6 sm:flex-row sm:items-center"
      >
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#267E3E]" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-extrabold text-[#282C3F]">
              Fair Portion & Transparent Demo Policy
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#686B78]">
              Every MessPass credit redeems 1 complete standard mess thali or meal bowl. No fake
              “unlimited parcel” promises — helping local messes stay sustainable while keeping prices
              affordable for students.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
