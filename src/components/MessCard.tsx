import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, ShieldCheck, Star, Sparkles } from 'lucide-react';
import type { Mess } from '../types';
import { useApp } from '../context/AppContext';
import { VegBadge } from './VegBadge';

interface MessCardProps {
  mess: Mess;
  recommendedReason?: string;
  showMenuPreview?: boolean;
}

export const MessCard: React.FC<MessCardProps> = ({
  mess,
  recommendedReason,
  showMenuPreview = false,
}) => {
  const { state, toggleFavoriteMess } = useApp();
  const isFav = state.profile.favoriteMessIds.includes(mess.id);

  const lunchAvail = Math.max(0, mess.slots.lunch.capacity - mess.slots.lunch.reserved);
  const dinnerAvail = Math.max(0, mess.slots.dinner.capacity - mess.slots.dinner.reserved);
  const totalAvail = lunchAvail + dinnerAvail;
  const totalCap = mess.slots.lunch.capacity + mess.slots.dinner.capacity;
  const fillPct = Math.round(((totalCap - totalAvail) / Math.max(1, totalCap)) * 100);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9E9EB] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FC8019]/40 hover:shadow-[0_14px_30px_rgba(40,44,63,0.10)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F7F7F7]">
        <img
          src={mess.image}
          alt={mess.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {recommendedReason ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FC8019] px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {recommendedReason}
            </span>
          ) : (
            mess.fssaiVerified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#282C3F] shadow-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-[#267E3E]" aria-hidden="true" />
                Hygiene {mess.hygieneScore}%
              </span>
            )
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleFavoriteMess(mess.id)}
          aria-label={isFav ? `Remove ${mess.name} from favorites` : `Save ${mess.name} to favorites`}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#282C3F] shadow-sm transition hover:scale-105"
        >
          <Heart
            className={`h-4 w-4 ${isFav ? 'fill-[#E23744] text-[#E23744]' : 'text-[#686B78]'}`}
          />
        </button>

        <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between text-white">
          <span className="text-sm font-extrabold tracking-tight">
            ₹{mess.pricePerMeal}
            <span className="text-xs font-medium text-white/85"> / meal</span>
          </span>
          <span className="rounded-md bg-black/55 px-2 py-0.5 text-[11px] font-semibold backdrop-blur-xs">
            {mess.distanceKm} km • {mess.walkMinutes} min walk
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <VegBadge type={mess.isPureVeg ? 'pure-veg' : 'mixed'} />
              <h3 className="truncate text-base font-bold text-[#282C3F]">
                <Link to={`/mess/${mess.id}`} className="hover:text-[#FC8019]">
                  {mess.name}
                </Link>
              </h3>
            </div>
            <p className="mt-0.5 truncate text-xs text-[#686B78]">
              {mess.cuisines.join(' • ')}
            </p>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#267E3E] px-2 py-0.5 text-xs font-bold text-white">
            <Star className="h-3 w-3 fill-white" aria-hidden="true" />
            {mess.rating.toFixed(1)}
          </span>
        </div>

        <p className="mt-2 flex items-center gap-1 text-xs text-[#686B78]">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FC8019]" aria-hidden="true" />
          <span className="truncate">{mess.area}</span>
        </p>

        {showMenuPreview && (
          <p className="mt-2.5 line-clamp-2 rounded-lg bg-[#F7F7F7] px-2.5 py-2 text-xs text-[#282C3F]">
            <span className="font-semibold text-[#686B78]">Today: </span>
            {mess.todayPreview}
          </p>
        )}

        <div className="mt-3 space-y-1.5 border-t border-[#E9E9EB] pt-3">
          <div className="flex items-center justify-between text-[11px] font-medium">
            <span className="text-[#686B78]">
              Lunch:{' '}
              <strong className={lunchAvail === 0 ? 'text-[#E23744]' : 'text-[#267E3E]'}>
                {lunchAvail === 0 ? 'Full' : `${lunchAvail} left`}
              </strong>
              {' · '}
              Dinner:{' '}
              <strong className={dinnerAvail === 0 ? 'text-[#E23744]' : 'text-[#267E3E]'}>
                {dinnerAvail === 0 ? 'Full' : `${dinnerAvail} left`}
              </strong>
            </span>
            <span className="text-[#686B78]">{fillPct}% booked</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E9E9EB]">
            <div
              className={`h-full rounded-full transition-all ${
                fillPct >= 90 ? 'bg-[#E23744]' : fillPct >= 70 ? 'bg-[#FC8019]' : 'bg-[#267E3E]'
              }`}
              style={{ width: `${Math.min(100, fillPct)}%` }}
            />
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 sm:mt-4">
          <Link
            to={`/mess/${mess.id}`}
            className="flex-1 whitespace-nowrap rounded-xl border border-[#FC8019] bg-white px-3 py-2 text-center text-xs font-bold text-[#FC8019] transition hover:bg-[#FFF3E8] active:scale-[0.98]"
          >
            View Menu
          </Link>
          <Link
            to={`/reserve?messId=${mess.id}`}
            className="flex-1 whitespace-nowrap rounded-xl bg-[#FC8019] px-3 py-2 text-center text-xs font-bold text-white transition hover:bg-[#E56E0C] active:scale-[0.98]"
          >
            Reserve
          </Link>
        </div>
      </div>
    </article>
  );
};
