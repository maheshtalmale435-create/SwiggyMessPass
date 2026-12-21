import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { RefreshCw, Sparkles, Utensils } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';

interface CravingKitchen {
  id: string;
  tab: string;
  messName: string;
  messId: string;
  distance: string;
  dishes: { name: string; image: string }[];
}

const KITCHENS: CravingKitchen[] = [
  {
    id: 'north',
    tab: 'NORTH INDIAN',
    messName: "Mom's Kitchen Alandi",
    messId: 'mess-moms-kitchen',
    distance: '0.2 km',
    dishes: [
      { name: 'Rajma Tadka', image: '/images/north-indian.jpg' },
      { name: 'Deluxe Thali', image: '/images/hero-thali.jpg' },
      { name: 'Aloo Paratha', image: '/images/snacks-breakfast.jpg' },
    ],
  },
  {
    id: 'south',
    tab: 'SOUTH INDIAN',
    messName: 'Ratnaprabha Upahargruh',
    messId: 'mess-ratnaprabha',
    distance: '0.3 km',
    dishes: [
      { name: 'Masala Dosa', image: '/images/south-indian.jpg' },
      { name: 'Puneri Misal', image: '/images/regional-thali.jpg' },
      { name: 'Filter Coffee', image: '/images/snacks-breakfast.jpg' },
    ],
  },
  {
    id: 'punjabi',
    tab: 'PUNJABI',
    messName: 'Samarth Mess & Tiffin',
    messId: 'mess-samarth',
    distance: '0.5 km',
    dishes: [
      { name: 'Amritsari Kulcha', image: '/images/punjabi-feast.jpg' },
      { name: 'Dum Biryani', image: '/images/biryani-handi.jpg' },
      { name: 'Paneer Tikka', image: '/images/hero-thali.jpg' },
    ],
  },
  {
    id: 'maharashtrian',
    tab: 'MAHARASHTRIAN',
    messName: 'Pathak Mess & Snacks',
    messId: 'mess-pathak',
    distance: '0.4 km',
    dishes: [
      { name: 'Zunka Bhakri', image: '/images/regional-thali.jpg' },
      { name: 'Kanda Poha', image: '/images/snacks-breakfast.jpg' },
      { name: 'Varan Bhaat', image: '/images/north-indian.jpg' },
    ],
  },
  {
    id: 'healthy',
    tab: 'HIGH PROTEIN',
    messName: "Sangita's Homestyle Tiffin",
    messId: 'mess-sangita',
    distance: '0.8 km',
    dishes: [
      { name: 'Paneer Millet Bowl', image: '/images/healthy-bowl.jpg' },
      { name: 'Grilled Chicken', image: '/images/healthy-bowl.jpg' },
      { name: 'Sprouts Chaat', image: '/images/snacks-breakfast.jpg' },
    ],
  },
];

const ORBIT_DISHES = [
  { image: '/images/hero-thali.jpg', label: 'Deluxe Thali', kitchenIdx: 0 },
  { image: '/images/south-indian.jpg', label: 'Masala Dosa', kitchenIdx: 1 },
  { image: '/images/punjabi-feast.jpg', label: 'Kulcha Chole', kitchenIdx: 2 },
  { image: '/images/healthy-bowl.jpg', label: 'Protein Bowl', kitchenIdx: 4 },
  { image: '/images/biryani-handi.jpg', label: 'Dum Biryani', kitchenIdx: 2 },
  { image: '/images/regional-thali.jpg', label: 'Zunka Bhakri', kitchenIdx: 3 },
  { image: '/images/north-indian.jpg', label: 'Rajma Chawal', kitchenIdx: 0 },
  { image: '/images/snacks-breakfast.jpg', label: 'Poha & Chai', kitchenIdx: 3 },
];

export const AajKyaKhayeinSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = KITCHENS[activeIdx];

  const handleSwapCraving = () => {
    setActiveIdx((prev) => (prev + 1) % KITCHENS.length);
  };

  return (
    <section className="relative overflow-hidden border-y border-[#E9E9EB] bg-gradient-to-br from-[#FFF8F2] via-white to-[#FFF3E8]/70 py-8 sm:py-14">
      {/* Soft Warm Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#FC8019]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-[#FC8019]/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Craving Switcher & Aaj Ki Thali */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3E8] px-3 py-1 text-[11px] font-extrabold tracking-wider text-[#FC8019] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Daily Variety • 1 Pass, Many Kitchens
            </span>

            <h2 className="font-display mt-2.5 text-2xl font-extrabold tracking-tight text-[#282C3F] sm:mt-3 sm:text-5xl sm:leading-[1.06]">
              AAJ KYA <span className="text-[#FC8019]">KHAYEIN?</span>
            </h2>
            <p className="mt-1.5 text-sm font-bold text-[#FC8019]">
              Ek Subscription, Sau Swaad.
            </p>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[#686B78] sm:text-sm">
              Pick a cuisine craving below or tap any rotating dish on the platter wheel to explore
              today’s freshly cooked mess thalis.
            </p>

            {/* Kitchen Selector Tabs */}
            <div className="mt-5">
              <p className="text-[10px] font-bold tracking-widest text-[#686B78] uppercase">
                Pick a Kitchen Craving
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {KITCHENS.map((k, idx) => {
                  const selected = idx === activeIdx;
                  return (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`relative rounded-xl px-3 py-1.5 text-[11px] font-extrabold tracking-wide transition ${
                        selected
                          ? 'text-[#FC8019]'
                          : 'text-[#686B78] hover:bg-white hover:text-[#282C3F]'
                      }`}
                    >
                      {k.tab}
                      {selected && (
                        <motion.span
                          layoutId="craving-underline"
                          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                          className="absolute inset-x-2 bottom-0 h-[2.5px] rounded-full bg-[#FC8019]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Aaj Ki Thali Card */}
            <div className="mt-5 rounded-2xl border border-[#E9E9EB] bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E9EB] pb-2.5 text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-extrabold tracking-wider text-[#282C3F] uppercase">
                  <Utensils className="h-3.5 w-3.5 text-[#FC8019]" aria-hidden="true" />
                  Aaj Ki Thali
                </span>
                <Link
                  to={`/mess/${current.messId}`}
                  className="font-bold text-[#FC8019] hover:underline"
                >
                  {current.messName} • {current.distance} →
                </Link>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="mt-4 grid grid-cols-3 gap-3"
                >
                  {current.dishes.map((d) => (
                    <Link
                      key={d.name}
                      to={`/mess/${current.messId}`}
                      className="group flex flex-col items-center text-center"
                    >
                      <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-[#FFF3E8] bg-[#F7F7F7] p-0.5 shadow-xs transition group-hover:border-[#FC8019] sm:h-20 sm:w-20">
                        <img
                          src={assetUrl(d.image)}
                          alt={d.name}
                          className="h-full w-full rounded-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                      <span className="mt-2 text-[11px] font-bold text-[#282C3F] group-hover:text-[#FC8019]">
                        {d.name}
                      </span>
                    </Link>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleSwapCraving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#FC8019] px-5 py-2.5 text-xs font-extrabold tracking-wide text-white shadow-sm hover:bg-[#E56E0C]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Swap Craving
              </motion.button>
              <Link
                to={`/mess/${current.messId}`}
                className="text-xs font-bold text-[#282C3F] hover:text-[#FC8019]"
              >
                View Full Menu →
              </Link>
            </div>
          </div>

          {/* Right: Multi-Ring Revolving Dish Platter */}
          <div className="flex items-center justify-center lg:col-span-6">
            <div className="relative flex h-[285px] w-[285px] items-center justify-center sm:h-[400px] sm:w-[400px]">
              {/* Pulsing Warm Glow */}
              <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.75, 0.45] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
                className="absolute h-44 w-44 rounded-full bg-[#FC8019]/18 blur-2xl sm:h-56 sm:w-56"
              />

              {/* Outer Dashed Orbit Track */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
                className="absolute inset-4 rounded-full border-2 border-dashed border-[#FC8019]/25"
              />

              {/* Inner Accent Ring */}
              <div
                aria-hidden="true"
                className="absolute inset-16 rounded-full border border-[#E9E9EB] bg-white/40 backdrop-blur-[1px] sm:inset-20"
              />

              {/* Center Hero Plate */}
              <motion.div
                key={current.id}
                initial={{ scale: 0.82, rotate: -14 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="relative z-10 flex flex-col items-center"
              >
                <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-[#FC8019] bg-white p-1 shadow-[0_14px_35px_rgba(252,128,25,0.28)] sm:h-36 sm:w-36">
                  <img
                    src={assetUrl(current.dishes[0].image)}
                    alt={current.dishes[0].name}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <span className="mt-2 rounded-full border border-[#E9E9EB] bg-white px-3 py-0.5 text-[10px] font-extrabold text-[#282C3F] shadow-sm">
                  {current.dishes[0].name}
                </span>
              </motion.div>

              {/* Revolving Orbiting Plates */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0"
              >
                {ORBIT_DISHES.map((dish, i) => {
                  const angle = (i / ORBIT_DISHES.length) * 2 * Math.PI;
                  const radiusPct = 42;
                  const left = 50 + radiusPct * Math.cos(angle);
                  const top = 50 + radiusPct * Math.sin(angle);
                  const isHighlighted = dish.kitchenIdx === activeIdx;

                  return (
                    <button
                      key={dish.label}
                      type="button"
                      onClick={() => setActiveIdx(dish.kitchenIdx)}
                      style={{ left: `${left}%`, top: `${top}%` }}
                      title={dish.label}
                      aria-label={`Select ${dish.label}`}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                        whileHover={{ scale: 1.24 }}
                        whileTap={{ scale: 0.94 }}
                        className={`h-12 w-12 overflow-hidden rounded-full bg-white p-0.5 shadow-md transition sm:h-16 sm:w-16 ${
                          isHighlighted
                            ? 'ring-2 ring-[#FC8019] ring-offset-2'
                            : 'border-2 border-white'
                        }`}
                      >
                        <img
                          src={assetUrl(dish.image)}
                          alt={dish.label}
                          className="h-full w-full rounded-full object-cover"
                        />
                      </motion.div>
                    </button>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
