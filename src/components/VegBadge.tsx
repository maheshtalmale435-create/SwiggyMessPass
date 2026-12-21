import React from 'react';
import type { DietaryType } from '../types';

interface VegBadgeProps {
  type: DietaryType | 'pure-veg' | 'mixed';
  showLabel?: boolean;
}

export const VegBadge: React.FC<VegBadgeProps> = ({ type, showLabel = false }) => {
  const isVeg = type === 'veg' || type === 'pure-veg';
  const isEgg = type === 'egg';
  const color = isVeg ? '#267E3E' : isEgg ? '#D97706' : '#E23744';
  const label =
    type === 'pure-veg'
      ? 'Pure Veg'
      : type === 'veg'
        ? 'Veg'
        : type === 'egg'
          ? 'Egg'
          : type === 'mixed'
            ? 'Veg & Non-Veg'
            : 'Non-Veg';

  return (
    <span className="inline-flex items-center gap-1.5" title={label}>
      <span
        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border bg-white"
        style={{ borderColor: color }}
        aria-hidden="true"
      >
        {isVeg || type === 'mixed' ? (
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
        ) : (
          <span
            className="h-0 w-0 border-x-[4px] border-b-[7px] border-x-transparent"
            style={{ borderBottomColor: color }}
          />
        )}
      </span>
      {showLabel && (
        <span className="text-xs font-medium text-[#686B78]">{label}</span>
      )}
    </span>
  );
};
