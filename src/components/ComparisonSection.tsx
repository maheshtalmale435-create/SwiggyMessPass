import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { MotionReveal } from './MotionReveal';

const COLUMNS = [
  {
    title: 'Traditional Mess',
    subtitle: 'Locked Single Provider',
    price: '~₹3,000 / mo',
    highlight: false,
    points: [
      { ok: true, text: 'Affordable per-meal base cost' },
      { ok: false, text: 'Locked to 1 kitchen for 30 days' },
      { ok: false, text: 'Money wasted if you skip or travel' },
      { ok: false, text: 'No live seat capacity visibility' },
    ],
  },
  {
    title: 'Daily Food Delivery',
    subtitle: 'À La Carte Ordering',
    price: '₹5,400+ / mo',
    highlight: false,
    points: [
      { ok: true, text: 'High restaurant & dish variety' },
      { ok: false, text: '₹150–₹250 per meal + delivery fees' },
      { ok: false, text: 'Too expensive for daily student dining' },
      { ok: false, text: 'Excess packaging waste every meal' },
    ],
  },
  {
    title: 'Swiggy MessPass',
    subtitle: 'The Missing Link',
    price: '₹61.5 / meal*',
    highlight: true,
    points: [
      { ok: true, text: '1 Pass across 6+ verified campus messes' },
      { ok: true, text: 'Swap kitchens or skip meals before cutoff' },
      { ok: true, text: 'Live seat capacity + ₹10 demand rewards' },
      { ok: true, text: 'Single-use QR pass & FSSAI hygiene scores' },
    ],
  },
];

export const ComparisonSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <MotionReveal>
        <div className="text-center">
          <span className="text-[11px] font-extrabold tracking-wider text-[#FC8019] uppercase sm:text-xs">
            Built for Campus Economics
          </span>
          <h2 className="font-display mt-1.5 text-xl font-extrabold text-[#282C3F] sm:mt-2 sm:text-3xl">
            Why MessPass Beats Both Alternatives
          </h2>
        </div>
      </MotionReveal>

      <div className="mt-6 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 no-scrollbar md:mt-8 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
        {COLUMNS.map((col, idx) => (
          <MotionReveal
            key={col.title}
            delayMs={idx * 90}
            className="w-[78vw] shrink-0 snap-start md:w-auto"
          >
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className={`flex h-full flex-col rounded-3xl border p-6 ${
                col.highlight
                  ? 'border-[#FC8019] bg-[#FFF8F2] shadow-[0_14px_34px_rgba(252,128,25,0.12)] ring-1 ring-[#FC8019]'
                  : 'border-[#E9E9EB] bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#282C3F]">{col.title}</h3>
                  <p className="text-xs font-semibold text-[#686B78]">{col.subtitle}</p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                    col.highlight
                      ? 'bg-[#FC8019] text-white'
                      : 'bg-[#F7F7F7] text-[#282C3F]'
                  }`}
                >
                  {col.price}
                </span>
              </div>

              <ul className="mt-5 space-y-3 border-t border-[#E9E9EB] pt-5">
                {col.points.map((pt) => (
                  <li key={pt.text} className="flex items-start gap-2.5 text-xs">
                    {pt.ok ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#267E3E]" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E23744]/80" />
                    )}
                    <span className={pt.ok ? 'font-medium text-[#282C3F]' : 'text-[#686B78]'}>
                      {pt.text}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </MotionReveal>
        ))}
      </div>
    </section>
  );
};
