import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Compass,
  CreditCard,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Utensils,
} from 'lucide-react';
import { FOOD_CATEGORIES } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { MessCard } from '../components/MessCard';
import { DishCard } from '../components/DishCard';
import { MotionReveal } from '../components/MotionReveal';
import { LiveSwapPlayground } from '../components/LiveSwapPlayground';
import { CreditProtectionSection } from '../components/CreditProtectionSection';
import { ComparisonSection } from '../components/ComparisonSection';
import { AajKyaKhayeinSection } from '../components/AajKyaKhayeinSection';
import { assetUrl } from '../utils/assetUrl';

const FAQS = [
  {
    q: 'How does one MessPass work across multiple messes?',
    a: 'Instead of paying one mess for 30 days upfront, your MessPass loads flexible meal credits into your account. Use 1 credit to reserve lunch at Annapurna today and dinner at FitBowl or Dakshin tomorrow.',
  },
  {
    q: 'What happens if I skip a meal?',
    a: 'If you skip an upcoming meal before the mess cancellation cutoff (usually 1 hour before service), your meal credit is automatically saved back to your MessPass balance per the plan skip limit.',
  },
  {
    q: 'Can I swap a reserved meal to another mess?',
    a: 'Yes! From My Subscription, click Swap Meal before the booking cutoff to move your reservation to any other participating mess with open slots. Same-tier swaps cost ₹0 extra.',
  },
  {
    q: 'How are hygiene and food quality verified?',
    a: 'Every partner mess undergoes FSSAI verification, monthly kitchen hygiene scoring, and live student rating tracking. You can view the hygiene score and reviews on every mess page.',
  },
  {
    q: 'Are meal credits unlimited or valid for extra parcels?',
    a: 'No — to keep quality high and pricing sustainable, each pass grants a fixed number of meal credits (1 credit = 1 standard thali/bowl dine-in or pickup portion). All prices shown are simulated demo pricing.',
  },
];

export const HomePage: React.FC = () => {
  const { state } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const hubMesses = state.messes.some((m) => m.campusHub === state.campusHub)
    ? state.messes.filter((m) => m.campusHub === state.campusHub)
    : state.messes;

  const smartRecommended = [...hubMesses]
    .sort((a, b) => {
      const aFav = state.profile.favoriteMessIds.includes(a.id) ? 0.5 : 0;
      const bFav = state.profile.favoriteMessIds.includes(b.id) ? 0.5 : 0;
      const aAvail = a.slots.lunch.capacity - a.slots.lunch.reserved;
      const bAvail = b.slots.lunch.capacity - b.slots.lunch.reserved;
      return b.rating + bFav + (bAvail > 15 ? 0.2 : 0) - (a.rating + aFav + (aAvail > 15 ? 0.2 : 0));
    })
    .slice(0, 3);

  const hubMessIds = new Set(hubMesses.map((m) => m.id));
  const popularDishes = state.menuItems
    .filter((m) => m.popular && m.available && hubMessIds.has(m.messId))
    .slice(0, 8);

  return (
    <div className="w-full max-w-full overflow-x-clip">
      {/* MOBILE-NATIVE APP HERO (< 768px) */}
      <section className="px-4 pb-4 pt-3 md:hidden">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#FC8019] to-[#FF9838] p-4 text-white shadow-md">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase">
                One Pass • Multiple Messes
              </span>
              <h1 className="font-display mt-1.5 text-xl font-extrabold leading-tight">
                Your Daily Meals, Your Way!
              </h1>
              <p className="mt-1 text-[11px] text-white/90">
                {state.subscription.remainingCredits} credits left • Swap or skip anytime
              </p>
              <div className="mt-3 flex gap-2">
                <Link
                  to="/explore"
                  className="rounded-xl bg-white px-3.5 py-1.5 text-[11px] font-extrabold text-[#FC8019] shadow-xs"
                >
                  Explore Messes
                </Link>
                <Link
                  to="/plans"
                  className="rounded-xl bg-black/20 px-3 py-1.5 text-[11px] font-bold text-white"
                >
                  Plans
                </Link>
              </div>
            </div>
            <img
              src={assetUrl('/images/hero-thali.jpg')}
              alt="Deluxe Indian thali"
              className="h-24 w-24 shrink-0 rounded-2xl border-2 border-white/60 object-cover shadow-md"
            />
          </div>
        </div>

        {/* 4-Button Mobile Quick Action Strip */}
        <div className="mt-3 grid grid-cols-4 gap-2">
          {[
            { to: '/reserve', label: 'Reserve', icon: CalendarCheck, tint: 'bg-[#FFF3E8] text-[#FC8019]' },
            { to: '/subscription', label: `${state.subscription.remainingCredits} Credits`, icon: Sparkles, tint: 'bg-[#ECFDF3] text-[#267E3E]' },
            { to: '/orders', label: 'Scan QR', icon: QrCode, tint: 'bg-[#EFF6FF] text-[#1D4ED8]' },
            { to: '/plans', label: 'Meal Plans', icon: CreditCard, tint: 'bg-[#F7F7F7] text-[#282C3F]' },
          ].map((qa) => {
            const Icon = qa.icon;
            return (
              <Link
                key={qa.to}
                to={qa.to}
                className="flex flex-col items-center rounded-2xl border border-[#E9E9EB] bg-white px-1.5 py-2.5 text-center shadow-2xs active:scale-95"
              >
                <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${qa.tint}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="mt-1.5 text-[10px] font-extrabold text-[#282C3F]">{qa.label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* DESKTOP & TABLET HERO SECTION (>= 768px) */}
      <section className="relative hidden border-b border-[#E9E9EB] bg-gradient-to-br from-[#FFF8F2] via-white to-[#FFF3E8]/60 md:block">
        {/* Ambient Decorative Blur Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FC8019]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-[#FC8019]/8 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-12 pt-8 sm:px-6 lg:grid-cols-12 lg:pb-16 lg:pt-12">
          <div className="lg:col-span-6">
            <span
              style={{ animationDelay: '40ms' }}
              className="animate-mp-fade-up inline-flex items-center gap-1.5 rounded-full border border-[#FC8019]/30 bg-white px-3.5 py-1.5 text-xs font-bold text-[#FC8019] shadow-xs"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              One Pass. Multiple Messes. Your Choice Every Day.
            </span>

            <h1
              style={{ animationDelay: '110ms' }}
              className="animate-mp-fade-up font-display mt-4 text-3xl font-extrabold tracking-tight text-[#282C3F] sm:text-5xl sm:leading-[1.1]"
            >
              Your Daily Meals, <span className="text-[#FC8019]">Your Way!</span>
            </h1>

            <p
              style={{ animationDelay: '180ms' }}
              className="animate-mp-fade-up mt-4 max-w-xl text-base leading-relaxed text-[#686B78] sm:text-lg"
            >
              Subscribe once. Explore multiple messes. Enjoy different meals every day.
              Reserve slots ahead, swap kitchens anytime, skip unused meals, and scan QR at the counter.
            </p>

            <div
              style={{ animationDelay: '250ms' }}
              className="animate-mp-fade-up mt-7 flex flex-wrap items-center gap-3"
            >
              <Link
                to="/explore"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#FC8019] px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(252,128,25,0.28)] transition hover:-translate-y-0.5 hover:bg-[#E56E0C] active:scale-[0.98]"
              >
                Explore Messes
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                to="/plans"
                className="inline-flex items-center gap-2 rounded-xl border border-[#282C3F] bg-white px-6 py-3.5 text-sm font-bold text-[#282C3F] transition hover:-translate-y-0.5 hover:border-[#FC8019] hover:text-[#FC8019] active:scale-[0.98]"
              >
                View Meal Plans
              </Link>
            </div>

            <div
              style={{ animationDelay: '320ms' }}
              className="animate-mp-fade-up mt-8 grid grid-cols-3 gap-4 border-t border-[#E9E9EB] pt-6"
            >
              <div>
                <p className="font-display text-xl font-extrabold text-[#282C3F] sm:text-2xl">
                  {hubMesses.length}+
                </p>
                <p className="text-xs font-medium text-[#686B78]">Verified Campus Messes</p>
              </div>
              <div>
                <p className="font-display text-xl font-extrabold text-[#267E3E] sm:text-2xl">₹61.5*</p>
                <p className="text-xs font-medium text-[#686B78]">Avg / Meal (Demo Pass)</p>
              </div>
              <div>
                <p className="font-display text-xl font-extrabold text-[#FC8019] sm:text-2xl">100%</p>
                <p className="text-xs font-medium text-[#686B78]">Skip Credit Protection</p>
              </div>
            </div>
          </div>

          <div style={{ animationDelay: '160ms' }} className="animate-mp-fade-up relative lg:col-span-6">
            {/* Floating Top Badges */}
            <div className="animate-mp-float absolute -top-3 right-4 z-10 hidden items-center gap-1.5 rounded-full border border-[#E9E9EB] bg-white px-3 py-1.5 text-xs font-extrabold text-[#282C3F] shadow-md sm:inline-flex">
              <Star className="h-3.5 w-3.5 fill-[#267E3E] text-[#267E3E]" aria-hidden="true" />
              4.7 Campus Avg Rating
            </div>

            <div className="animate-mp-float-delayed absolute left-4 top-6 z-10 hidden items-center gap-1.5 rounded-full border border-[#267E3E]/25 bg-white/95 px-3 py-1.5 text-xs font-bold text-[#267E3E] shadow-md backdrop-blur-xs sm:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              FSSAI Hygiene Audited
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#E9E9EB] bg-white p-2 shadow-xl">
              <img
                src={assetUrl('/images/hero-thali.jpg')}
                alt="Fresh Indian deluxe mess thali with paneer butter masala, dal tadka, butter naan, and rice"
                fetchPriority="high"
                className="aspect-[4/3] w-full rounded-2xl object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

            {/* Floating Live Pass Card */}
            <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-[#E9E9EB] bg-white/95 p-4 shadow-lg backdrop-blur-sm sm:absolute sm:-bottom-5 sm:left-6 sm:right-6 sm:mt-0">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#FC8019]">
                  <QrCode className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-extrabold text-[#282C3F]">
                    Active Pass: {state.subscription.remainingCredits} Meal Credits Left
                  </p>
                  <p className="truncate text-[11px] text-[#686B78]">
                    Next: Lunch at Annapurna Homestyle Mess
                  </p>
                </div>
              </div>
              <Link
                to="/orders"
                className="shrink-0 whitespace-nowrap rounded-xl bg-[#282C3F] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#FC8019]"
              >
                Open QR
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ANIMATED OFFER & HIGHLIGHT MARQUEE */}
      <section className="w-full max-w-full overflow-hidden border-b border-[#E9E9EB] bg-[#282C3F] py-2.5 text-white sm:py-3">
        <div className="flex w-max">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="flex shrink-0 items-center gap-10 pr-10 text-xs"
          >
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="flex shrink-0 items-center gap-3 whitespace-nowrap">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FC8019] via-[#FF9F4A] to-[#FC8019] px-3 py-1 font-extrabold text-white animate-mp-shimmer">
                  <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                  USE CODE: CAMPUS50
                </span>
                <span className="font-medium text-white/90">
                  Flat ₹50 off on Weekly &amp; Monthly MessPass checkout + ₹10 reward on smart demand picks!
                </span>
                <Link
                  to="/plans"
                  className="font-bold text-[#FC8019] hover:underline"
                >
                  Claim on Plans →
                </Link>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-12">
        <MotionReveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#282C3F] sm:text-2xl">
                What are you craving today?
              </h2>
              <p className="mt-1 text-sm text-[#686B78]">
                Explore messes by regional cuisine, diet type, or nutrition goals
              </p>
            </div>
            <Link to="/explore" className="shrink-0 whitespace-nowrap text-xs font-bold text-[#FC8019] hover:underline">
              See all messes →
            </Link>
          </div>

          <div className="mt-6 flex gap-3 overflow-x-auto pb-2 no-scrollbar sm:grid sm:grid-cols-4 sm:overflow-visible lg:grid-cols-8">
            {FOOD_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/explore?category=${encodeURIComponent(cat.id)}`}
                className="group flex w-28 shrink-0 flex-col items-center rounded-2xl border border-[#E9E9EB] bg-white p-3 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#FC8019] hover:shadow-md sm:w-auto"
              >
                <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-[#FFF3E8] bg-[#F7F7F7] transition-all group-hover:border-[#FC8019]">
                  <img
                    src={assetUrl(cat.image)}
                    alt={cat.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                  />
                </div>
                <span className="mt-2.5 text-xs font-bold text-[#282C3F] group-hover:text-[#FC8019]">
                  {cat.label}
                </span>
                <span className="mt-0.5 text-[10px] font-medium text-[#686B78]">{cat.tag}</span>
              </Link>
            ))}
          </div>
        </MotionReveal>
      </section>

      <AajKyaKhayeinSection />

      {/* SMART MESS RECOMMENDATIONS */}
      <section className="bg-[#F7F7F7] py-7 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <MotionReveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF3E8] px-2.5 py-0.5 text-[11px] font-bold text-[#FC8019]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Smart Recommendations for {state.profile.name.split(' ')[0]}
                </span>
                <h2 className="font-display mt-2 text-xl font-extrabold text-[#282C3F] sm:text-2xl">
                  Best-Fit Messes Near {state.campusHub.split('&')[0]}
                </h2>
                <p className="mt-1 text-sm text-[#686B78]">
                  Ranked by your favorite cuisines, hygiene score, walking distance, and open seat capacity
                </p>
              </div>
              <Link
                to="/reserve"
                className="shrink-0 whitespace-nowrap rounded-xl bg-[#FC8019] px-4 py-2.5 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#E56E0C]"
              >
                Quick Reserve Seat
              </Link>
            </div>
          </MotionReveal>

          <div className="mt-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 no-scrollbar md:grid md:grid-cols-2 md:gap-6 md:overflow-visible lg:grid-cols-3">
            {smartRecommended.map((mess, idx) => (
              <MotionReveal
                key={mess.id}
                delayMs={(idx % 3) * 80}
                className="w-[76vw] shrink-0 snap-start md:w-auto"
              >
                <MessCard
                  mess={mess}
                  showMenuPreview
                  recommendedReason={
                    idx === 0
                      ? 'Top Match • Favorite'
                      : idx === 1
                        ? 'High Hygiene & Open Seats'
                        : 'Fastest Walk • Zero Wait'
                  }
                />
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <LiveSwapPlayground />

      {/* FEATURED MESSES */}
      <section className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-12">
        <MotionReveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#282C3F] sm:text-2xl">
                Featured Campus Messes
              </h2>
              <p className="mt-1 text-sm text-[#686B78]">
                Verified tiffin kitchens accepting MessPass credits today
              </p>
            </div>
            <Link to="/explore" className="shrink-0 whitespace-nowrap text-xs font-bold text-[#FC8019] hover:underline">
              Explore with filters →
            </Link>
          </div>
        </MotionReveal>

        <div className="mt-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 no-scrollbar sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible lg:grid-cols-3">
          {hubMesses.map((mess, idx) => (
            <MotionReveal
              key={mess.id}
              delayMs={(idx % 3) * 80}
              className="w-[76vw] shrink-0 snap-start sm:w-auto"
            >
              <MessCard mess={mess} showMenuPreview />
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* TODAY'S POPULAR MENUS */}
      <section className="border-y border-[#E9E9EB] bg-[#F7F7F7] py-7 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <MotionReveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-extrabold text-[#282C3F] sm:text-2xl">
                  Today’s Popular Menus
                </h2>
                <p className="mt-1 text-sm text-[#686B78]">
                  Freshly cooked thalis, dosas, biryanis & protein bowls ready for reservation
                </p>
              </div>
              <Link to="/reserve" className="shrink-0 whitespace-nowrap text-xs font-bold text-[#FC8019] hover:underline">
                Reserve a meal →
              </Link>
            </div>
          </MotionReveal>

          <div className="mt-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 no-scrollbar sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible lg:grid-cols-4">
            {popularDishes.map((item, idx) => {
              const mess = state.messes.find((m) => m.id === item.messId);
              return (
                <MotionReveal
                  key={item.id}
                  delayMs={(idx % 4) * 70}
                  className="w-[62vw] shrink-0 snap-start sm:w-auto"
                >
                  <DishCard item={item} messName={mess?.name ?? 'Partner Mess'} />
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      <CreditProtectionSection />

      <ComparisonSection />

      {/* HOW MESSPASS WORKS */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-14">
        <MotionReveal>
          <div className="text-center">
            <span className="text-[11px] font-extrabold tracking-wider text-[#FC8019] uppercase sm:text-xs">
              Simple 4-Step Flow
            </span>
            <h2 className="font-display mt-1.5 text-xl font-extrabold text-[#282C3F] sm:mt-2 sm:text-3xl">
              How Swiggy MessPass Works
            </h2>
          </div>
        </MotionReveal>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-6 lg:grid-cols-4">
          {[
            {
              step: '01',
              title: 'Choose a Subscription',
              desc: 'Pick a Weekly, Monthly, or Custom meal credit pass tailored to your college routine.',
              icon: CreditCard,
            },
            {
              step: '02',
              title: 'Explore Nearby Messes',
              desc: 'Compare daily menus, hygiene scores, walking distances, and live seat availability.',
              icon: Compass,
            },
            {
              step: '03',
              title: 'Reserve or Swap Meals',
              desc: 'Lock in lunch or dinner ahead, swap to a new mess anytime, or skip to save credits.',
              icon: RefreshCw,
            },
            {
              step: '04',
              title: 'Scan QR & Enjoy',
              desc: 'Flash your digital MessPass QR code at the counter for instant, cashless meal redemption.',
              icon: QrCode,
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <MotionReveal key={item.step} delayMs={idx * 90}>
                <div className="group relative h-full rounded-2xl border border-[#E9E9EB] bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-[#FC8019]/60 hover:shadow-md">
                  <span className="font-display text-xs font-extrabold text-[#FC8019]">
                    STEP {item.step}
                  </span>
                  <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#FC8019] transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#FC8019] group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#282C3F]">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#686B78]">{item.desc}</p>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </section>

      {/* WHY CHOOSE MESSPASS & VERIFIED PARTNERS */}
      <section className="bg-[#282C3F] py-9 text-white sm:py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
          <MotionReveal>
            <div>
              <span className="text-xs font-extrabold tracking-wider text-[#FC8019] uppercase">
                Why Students Switch to MessPass
              </span>
              <h2 className="font-display mt-2 text-2xl font-extrabold sm:text-3xl">
                Zero Food Fatigue. Zero Wasted Money.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Traditional hostel messes force one kitchen for 30 days—and forfeit your money when
                you go home or eat out. MessPass gives you complete freedom with transparent rules.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  'Multi-mess dining: North Indian lunch, South Indian breakfast, Protein bowl dinner',
                  'Skip before cutoff and retain your unused meal credit automatically',
                  'Smart Demand Balance: get ₹10–₹15 wallet rewards when dining at less crowded messes',
                  'FSSAI verified kitchens with public hygiene scores & live student reviews',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5 text-sm text-white/90">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FC8019]" aria-hidden="true" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </MotionReveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: CalendarCheck,
                title: 'Flexible Subscriptions',
                text: 'Weekly, Monthly, or Custom credit passes with clear per-meal accountability.',
              },
              {
                icon: ShieldCheck,
                title: 'Verified Mess Partners',
                text: 'Every kitchen passes FSSAI document checks and hygiene audits before onboarding.',
              },
              {
                icon: Utensils,
                title: 'Live Capacity Tracking',
                text: 'See exact seats remaining for lunch & dinner so you never stand in an endless queue.',
              },
              {
                icon: Star,
                title: 'Honest Student Reviews',
                text: 'Verified ratings from hostelers and PG students on your own campus.',
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <MotionReveal key={card.title} delayMs={idx * 80}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-[#FC8019]/50 hover:bg-white/10">
                    <Icon className="h-5 w-5 text-[#FC8019]" aria-hidden="true" />
                    <h3 className="mt-3 text-sm font-bold text-white">{card.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/70">{card.text}</p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* STUDENT TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-14">
        <MotionReveal>
          <h2 className="font-display text-center text-xl font-extrabold text-[#282C3F] sm:text-2xl">
            Loved by Hostelers & PG Residents
          </h2>
        </MotionReveal>
        <div className="mt-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 no-scrollbar md:mt-8 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
          {[
            {
              name: 'Aarav Sharma',
              meta: 'B.Tech CSE, MIT-WPU Pune',
              quote:
                'Having 6 messes on one pass cured my hostel food boredom. I have dosa at Dakshin in the morning and high-protein bowls at FitBowl after gym!',
            },
            {
              name: 'Sneha Nair',
              meta: 'MBA Student, Symbiosis PG',
              quote:
                'Skipping dinner whenever I have late group projects saves my meal credits instead of wasting money. The QR counter scan takes 2 seconds.',
            },
            {
              name: 'Rohan Patil',
              meta: '3rd Year Mechanical, Kothrud',
              quote:
                'Swapping from a packed mess to Sahyadri Bhojanalay during peak lunch even gave me ₹10 cashback in my wallet. Super smart system.',
            },
          ].map((t, idx) => (
            <MotionReveal key={t.name} delayMs={idx * 90} className="w-[78vw] shrink-0 snap-start md:w-auto">
              <blockquote className="flex h-full flex-col justify-between rounded-2xl border border-[#E9E9EB] bg-white p-4 shadow-2xs transition hover:-translate-y-1 hover:shadow-md sm:p-6">
                <p className="text-sm leading-relaxed text-[#282C3F]">“{t.quote}”</p>
                <footer className="mt-4 border-t border-[#E9E9EB] pt-3">
                  <p className="text-xs font-extrabold text-[#282C3F]">{t.name}</p>
                  <p className="text-[11px] text-[#686B78]">{t.meta}</p>
                </footer>
              </blockquote>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="border-t border-[#E9E9EB] bg-[#F7F7F7] py-8 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-display text-center text-xl font-extrabold text-[#282C3F] sm:text-2xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-7 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-[#E9E9EB] bg-white transition hover:border-[#FC8019]/50"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#282C3F]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#686B78] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#FC8019]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#E9E9EB] px-5 py-3.5 text-xs leading-relaxed text-[#686B78]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
