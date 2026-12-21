import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { RefreshCw, Sparkles } from 'lucide-react';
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

const ORBIT_IMAGES = [
  '/images/hero-thali.jpg',
  '/images/south-indian.jpg',
  '/images/punjabi-feast.jpg',
  '/images/healthy-bowl.jpg',
  '/images/biryani-handi.jpg',
  '/images/regional-thali.jpg',
  '/images/north-indian.jpg',
  '/images/snacks-breakfast.jpg',
];

export const AajKyaKhayeinSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = KITCHENS[activeIdx];

  const handleSwapCraving = () => {
    setActiveIdx((prev) => (prev + 1) % KITCHENS.length);
  };

  return (
    <section className="relative overflow-hidden bg-[#1E2130] py-14 text-white">
      {/* Subtle Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Craving Switcher & Aaj Ki Thali */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-widest text-[#FC8019] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Vachan 01 / Variety
            </span>

            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl sm:leading-[1.05]">
              AAJ KYA <span className="text-[#FC8019]">KHAYEIN?</span>
            </h2>
            <p className="mt-2 text-sm font-bold text-[#FC8019]">
              Ek Subscription, Sau Swaad.
            </p>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-white/75 sm:text-sm">
              One MessPass unlocks verified campus kitchens across cuisines. Pick a craving below
              or spin the dish wheel to explore today’s thalis.
            </p>

            {/* Kitchen Selector Tabs */}
            <div className="mt-6">
              <p className="text-[10px] font-bold tracking-widest text-white/50 uppercase">
                Pick a Kitchen Craving
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {KITCHENS.map((k, idx) => {
                  const selected = idx === activeIdx;
                  return (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`relative rounded-lg px-2.5 py-1.5 text-[11px] font-extrabold tracking-wide transition ${
                        selected ? 'text-white' : 'text-white/55 hover:text-white'
                      }`}
                    >
                      {k.tab}
                      {selected && (
                        <motion.span
                          layoutId="craving-underline"
                          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                          className="absolute inset-x-1 bottom-0 h-[2.5px] rounded-full bg-[#FC8019]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Aaj Ki Thali Preview */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="font-bold tracking-wider text-white/60 uppercase">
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
                      <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-white/20 bg-[#282C3F] p-0.5 transition group-hover:border-[#FC8019] sm:h-18 sm:w-18">
                        <img
                          src={assetUrl(d.image)}
                          alt={d.name}
                          className="h-full w-full rounded-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                      <span className="mt-2 text-[11px] font-bold text-white/90 group-hover:text-[#FC8019]">
                        {d.name}
                      </span>
                    </Link>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleSwapCraving}
              className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold tracking-wider text-[#FC8019] uppercase hover:text-white"
            >
              Swap Craving
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.button>
          </div>

          {/* Right: Rotating Dish Orbit Globe */}
          <div className="flex items-center justify-center lg:col-span-6">
            <div className="relative flex h-[264px] w-[264px] items-center justify-center sm:h-[380px] sm:w-[380px]">
              {/* Concentric Orbit Rings */}
              <div className="absolute inset-4 rounded-full border border-dashed border-white/15" />
              <div className="absolute inset-14 rounded-full border border-white/10 sm:inset-16" />

              {/* Center Hero Plate */}
              <motion.div
                key={current.id}
                initial={{ scale: 0.85, rotate: -12 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="relative z-10 h-22 w-22 overflow-hidden rounded-full border-4 border-[#FC8019] shadow-[0_0_40px_rgba(252,128,25,0.35)] sm:h-32 sm:w-32"
              >
                <img
                  src={assetUrl(current.dishes[0].image)}
                  alt={current.dishes[0].name}
                  className="h-full w-full object-cover"
                />
              </motion.div>

              {/* Orbiting Dishes */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0"
              >
                {ORBIT_IMAGES.map((img, i) => {
                  const angle = (i / ORBIT_IMAGES.length) * 2 * Math.PI;
                  const radiusPct = 42;
                  const left = 50 + radiusPct * Math.cos(angle);
                  const top = 50 + radiusPct * Math.sin(angle);
                  return (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => setActiveIdx(i % KITCHENS.length)}
                      style={{ left: `${left}%`, top: `${top}%` }}
                      aria-label="Select orbiting dish"
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
                        whileHover={{ scale: 1.22 }}
                        className="h-11 w-11 overflow-hidden rounded-full border-2 border-white/80 bg-[#282C3F] shadow-lg sm:h-16 sm:w-16"
                      >
                        <img src={assetUrl(img)} alt="" className="h-full w-full object-cover" />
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
