import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';
import type { MenuItem } from '../types';
import { VegBadge } from './VegBadge';
import { formatSlotLabel } from '../utils/format';

interface DishCardProps {
  item: MenuItem;
  messName: string;
}

export const DishCard: React.FC<DishCardProps> = ({ item, messName }) => {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9E9EB] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#FC8019]/40 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F7F7]">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-[#282C3F] shadow-sm">
          {formatSlotLabel(item.slot)}
        </span>
        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-[#267E3E] px-1.5 py-0.5 text-[11px] font-bold text-white">
          <Star className="h-3 w-3 fill-white" aria-hidden="true" />
          {item.rating.toFixed(1)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <div className="flex items-start gap-2">
          <div className="mt-0.5">
            <VegBadge type={item.dietary} />
          </div>
          <h3 className="line-clamp-1 text-sm font-bold text-[#282C3F]">{item.name}</h3>
        </div>
        <p className="mt-1 truncate text-xs font-medium text-[#686B78]">{messName}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <div>
            <span className="text-sm font-extrabold text-[#282C3F]">₹{item.price}</span>
            <span className="ml-1.5 text-[11px] font-semibold text-[#FC8019]">
              or {item.credits} credit
            </span>
          </div>
          <Link
            to={`/mess/${item.messId}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#FC8019] hover:underline"
          >
            Order
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
};
