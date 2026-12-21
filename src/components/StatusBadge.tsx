import React from 'react';
import type { ReservationStatus } from '../types';
import { getStatusMeta } from '../utils/format';

export const StatusBadge: React.FC<{ status: ReservationStatus }> = ({ status }) => {
  const meta = getStatusMeta(status);
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.bgClass} ${meta.textClass} ${meta.borderClass}`}
    >
      {meta.label}
    </span>
  );
};
