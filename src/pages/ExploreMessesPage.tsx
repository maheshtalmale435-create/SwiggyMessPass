import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { List, Map as MapIcon, MapPin, Search, SlidersHorizontal, Star, X } from 'lucide-react';
import { CAMPUS_HUBS } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { MessCard } from '../components/MessCard';

const CUISINE_OPTIONS = [
  'All',
  'North Indian',
  'South Indian',
  'Maharashtrian',
  'Punjabi',
  'Gujarati',
  'Healthy Meals',
  'Hyderabadi',
];

export const ExploreMessesPage: React.FC = () => {
  const { state, searchQuery, setSearchQuery, setCampusHub } = useApp();
  const [searchParams] = useSearchParams();

  const initialCat = searchParams.get('category');

  const [dietFilter, setDietFilter] = useState<'all' | 'pure-veg' | 'non-veg'>(() =>
    initialCat === 'Pure Veg' ? 'pure-veg' : initialCat === 'Non-Veg' ? 'non-veg' : 'all'
  );
  const [cuisineFilter, setCuisineFilter] = useState<string>(() =>
    initialCat && CUISINE_OPTIONS.includes(initialCat) ? initialCat : 'All'
  );
  const [maxDistance, setMaxDistance] = useState<number>(2);
  const [minRating, setMinRating] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(130);
  const [slotFilter, setSlotFilter] = useState<'any' | 'lunch' | 'dinner'>('any');
  const [sortBy, setSortBy] = useState<'popularity' | 'rating' | 'distance' | 'price'>('popularity');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [hubOnly, setHubOnly] = useState(true);
  const [selectedMapMessId, setSelectedMapMessId] = useState<string>(state.messes[0]?.id ?? '');

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) setSearchQuery(q);
  }, [searchParams, setSearchQuery]);

  const hasHubMesses = state.messes.some((m) => m.campusHub === state.campusHub);

  const filteredMesses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return state.messes
      .filter((mess) => {
        if (hubOnly && hasHubMesses && mess.campusHub !== state.campusHub) return false;
        if (dietFilter === 'pure-veg' && !mess.isPureVeg) return false;
        if (dietFilter === 'non-veg' && !mess.hasNonVeg) return false;
        if (cuisineFilter !== 'All' && !mess.cuisines.includes(cuisineFilter as never)) return false;
        if (mess.distanceKm > maxDistance) return false;
        if (mess.rating < minRating) return false;
        if (mess.pricePerMeal > maxPrice) return false;

        if (slotFilter === 'lunch') {
          const avail = mess.slots.lunch.capacity - mess.slots.lunch.reserved;
          if (mess.slots.lunch.isClosed || avail <= 0) return false;
        }
        if (slotFilter === 'dinner') {
          const avail = mess.slots.dinner.capacity - mess.slots.dinner.reserved;
          if (mess.slots.dinner.isClosed || avail <= 0) return false;
        }

        if (q) {
          const messDishes = state.menuItems
            .filter((item) => item.messId === mess.id)
            .map((item) => item.name.toLowerCase())
            .join(' ');
          const haystack = `${mess.name} ${mess.area} ${mess.cuisines.join(' ')} ${mess.todayPreview} ${messDishes}`.toLowerCase();
          if (!haystack.includes(q)) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'distance') return a.distanceKm - b.distanceKm;
        if (sortBy === 'price') return a.pricePerMeal - b.pricePerMeal;
        return b.reviewCount - a.reviewCount;
      });
  }, [
    state.messes,
    state.menuItems,
    searchQuery,
    dietFilter,
    cuisineFilter,
    maxDistance,
    minRating,
    maxPrice,
    slotFilter,
    sortBy,
    hubOnly,
    hasHubMesses,
    state.campusHub,
  ]);

  const resetFilters = () => {
    setSearchQuery('');
    setDietFilter('all');
    setCuisineFilter('All');
    setMaxDistance(2);
    setMinRating(0);
    setMaxPrice(130);
    setSlotFilter('any');
    setSortBy('popularity');
  };

  const selectedMapMess =
    filteredMesses.find((m) => m.id === selectedMapMessId) ?? filteredMesses[0] ?? null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-8">
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 border-b border-[#E9E9EB] pb-4 sm:gap-4 sm:pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-xl font-extrabold text-[#282C3F] sm:text-3xl">
            Explore Verified Campus Messes
          </h1>
          <p className="mt-1 text-sm text-[#686B78]">
            Showing {filteredMesses.length} participating kitchens near{' '}
            <strong className="text-[#282C3F]">{state.campusHub}</strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Campus hub location"
            value={state.campusHub}
            onChange={(e) => setCampusHub(e.target.value)}
            className="rounded-xl border border-[#E9E9EB] bg-[#F7F7F7] px-3 py-2 text-xs font-semibold text-[#282C3F]"
          >
            {CAMPUS_HUBS.map((hub) => (
              <option key={hub} value={hub}>
                {hub}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setHubOnly((v) => !v)}
            className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
              !hubOnly
                ? 'border-[#FC8019] bg-[#FFF3E8] text-[#FC8019]'
                : 'border-[#E9E9EB] bg-white text-[#686B78]'
            }`}
          >
            {hubOnly ? 'This Campus Only' : 'All Hubs'}
          </button>

          <div className="inline-flex rounded-xl border border-[#E9E9EB] bg-[#F7F7F7] p-1">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                viewMode === 'list' ? 'bg-white text-[#FC8019] shadow-2xs' : 'text-[#686B78]'
              }`}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                viewMode === 'map' ? 'bg-white text-[#FC8019] shadow-2xs' : 'text-[#686B78]'
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
              Campus Map
            </button>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mt-6 space-y-4 rounded-2xl border border-[#E9E9EB] bg-[#F7F7F7] p-4">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-4">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#686B78]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mess, dish (e.g., Biryani, Dosa)..."
              aria-label="Filter messes by name or dish"
              className="w-full rounded-xl border border-[#E9E9EB] bg-white py-2.5 pl-9 pr-3 text-xs font-medium text-[#282C3F] focus:border-[#FC8019] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar md:col-span-8 md:flex-wrap md:overflow-visible md:pb-0">
            <select
              aria-label="Sort messes"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-xl border border-[#E9E9EB] bg-white px-3 py-2 text-xs font-semibold text-[#282C3F]"
            >
              <option value="popularity">Sort: Popularity</option>
              <option value="rating">Sort: Rating (High to Low)</option>
              <option value="distance">Sort: Nearest First</option>
              <option value="price">Sort: Price (Low to High)</option>
            </select>

            <select
              aria-label="Dietary preference"
              value={dietFilter}
              onChange={(e) => setDietFilter(e.target.value as typeof dietFilter)}
              className="rounded-xl border border-[#E9E9EB] bg-white px-3 py-2 text-xs font-semibold text-[#282C3F]"
            >
              <option value="all">Veg & Non-Veg</option>
              <option value="pure-veg">Pure Veg Only</option>
              <option value="non-veg">Has Non-Veg</option>
            </select>

            <select
              aria-label="Available slot"
              value={slotFilter}
              onChange={(e) => setSlotFilter(e.target.value as typeof slotFilter)}
              className="rounded-xl border border-[#E9E9EB] bg-white px-3 py-2 text-xs font-semibold text-[#282C3F]"
            >
              <option value="any">Any Meal Slot</option>
              <option value="lunch">Open for Lunch</option>
              <option value="dinner">Open for Dinner</option>
            </select>

            <select
              aria-label="Minimum rating"
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="rounded-xl border border-[#E9E9EB] bg-white px-3 py-2 text-xs font-semibold text-[#282C3F]"
            >
              <option value={0}>Any Rating</option>
              <option value={4.5}>Rating 4.5+</option>
              <option value={4.7}>Rating 4.7+</option>
            </select>

            <select
              aria-label="Max distance"
              value={maxDistance}
              onChange={(e) => setMaxDistance(Number(e.target.value))}
              className="rounded-xl border border-[#E9E9EB] bg-white px-3 py-2 text-xs font-semibold text-[#282C3F]"
            >
              <option value={2}>Within 2 km</option>
              <option value={1}>Within 1 km</option>
              <option value={0.6}>Within 600 m</option>
            </select>

            <select
              aria-label="Max meal price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="rounded-xl border border-[#E9E9EB] bg-white px-3 py-2 text-xs font-semibold text-[#282C3F]"
            >
              <option value={130}>Price: Any</option>
              <option value={85}>Under ₹85/meal</option>
              <option value={100}>Under ₹100/meal</option>
            </select>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-xl border border-[#E9E9EB] bg-white px-3 py-2 text-xs font-bold text-[#686B78] hover:text-[#E23744]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        {/* Cuisine Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-[#686B78]" aria-hidden="true" />
          {CUISINE_OPTIONS.map((cuisine) => (
            <button
              key={cuisine}
              type="button"
              onClick={() => setCuisineFilter(cuisine)}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
                cuisineFilter === cuisine
                  ? 'bg-[#FC8019] text-white'
                  : 'border border-[#E9E9EB] bg-white text-[#282C3F] hover:border-[#FC8019]'
              }`}
            >
              {cuisine}
            </button>
          ))}
        </div>
      </div>

      {/* Results Area */}
      {filteredMesses.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-[#D4D5D9] bg-[#F7F7F7] p-12 text-center">
          <p className="text-base font-bold text-[#282C3F]">No messes matched those exact filters</p>
          <p className="mt-1 text-xs text-[#686B78]">
            Try widening your distance, rating, or dietary filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-xl bg-[#FC8019] px-5 py-2.5 text-xs font-bold text-white"
          >
            Reset All Filters
          </button>
        </div>
      ) : viewMode === 'list' ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMesses.map((mess) => (
            <MessCard key={mess.id} mess={mess} showMenuPreview />
          ))}
        </div>
      ) : (
        /* Interactive Campus Map View */
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="relative h-[420px] overflow-hidden rounded-2xl border border-[#E9E9EB] bg-[#F4F6F8] lg:col-span-8">
            {/* Stylized Campus Map Grid */}
            <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <pattern id="campus-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#E2E8F0" strokeWidth="0.4" />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#campus-grid)" />
              <path d="M 0 48 Q 45 42 100 54" fill="none" stroke="#CBD5E1" strokeWidth="2.5" />
              <path d="M 48 0 Q 52 50 45 100" fill="none" stroke="#CBD5E1" strokeWidth="2" />
            </svg>

            <div className="absolute left-4 top-4 rounded-xl border border-[#E9E9EB] bg-white/95 px-3 py-1.5 text-xs font-bold text-[#282C3F] shadow-xs">
              Interactive Campus Map (Demo Coordinates)
            </div>

            {/* Campus Center Marker */}
            <div
              style={{ left: '48%', top: '48%' }}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#282C3F] px-2.5 py-1 text-[10px] font-bold text-white shadow"
            >
              Campus Gate
            </div>

            {filteredMesses.map((mess) => {
              const active = selectedMapMess?.id === mess.id;
              const lunchLeft = Math.max(0, mess.slots.lunch.capacity - mess.slots.lunch.reserved);
              return (
                <button
                  key={mess.id}
                  type="button"
                  onClick={() => setSelectedMapMessId(mess.id)}
                  style={{ left: `${mess.mapCoords.x}%`, top: `${mess.mapCoords.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 px-2.5 py-1 text-[11px] font-bold shadow-md transition ${
                    active
                      ? 'z-20 scale-110 border-white bg-[#FC8019] text-white'
                      : 'z-10 border-[#FC8019] bg-white text-[#282C3F] hover:bg-[#FFF3E8]'
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {mess.name.split(' ')[0]} ({lunchLeft}L)
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-4">
            {selectedMapMess && (
              <div className="rounded-2xl border border-[#E9E9EB] bg-white p-4 shadow-sm">
                <img
                  src={selectedMapMess.image}
                  alt={selectedMapMess.name}
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-base font-extrabold text-[#282C3F]">{selectedMapMess.name}</h2>
                    <p className="text-xs text-[#686B78]">{selectedMapMess.address}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded bg-[#267E3E] px-2 py-0.5 text-xs font-bold text-white">
                    <Star className="h-3 w-3 fill-white" />
                    {selectedMapMess.rating}
                  </span>
                </div>
                <p className="mt-3 rounded-xl bg-[#F7F7F7] p-3 text-xs text-[#282C3F]">
                  <strong>Today: </strong>
                  {selectedMapMess.todayPreview}
                </p>
                <div className="mt-4 flex gap-2">
                  <Link
                    to={`/mess/${selectedMapMess.id}`}
                    className="flex-1 rounded-xl border border-[#FC8019] py-2.5 text-center text-xs font-bold text-[#FC8019]"
                  >
                    View Details
                  </Link>
                  <Link
                    to={`/reserve?messId=${selectedMapMess.id}`}
                    className="flex-1 rounded-xl bg-[#FC8019] py-2.5 text-center text-xs font-bold text-white"
                  >
                    Reserve Meal
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
