import React, { useState } from 'react';
import { ScanLine } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/StatusBadge';
import { formatDateShort, formatSlotLabel } from '../../utils/format';

export const PartnerReservationsPage: React.FC = () => {
  const { state, redeemReservationQr } = useApp();
  const [showAllMesses, setShowAllMesses] = useState(true);

  const list = showAllMesses
    ? state.reservations
    : state.reservations.filter((r) => r.messId === state.partnerMessId);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E9E9EB] bg-white p-4">
        <div>
          <h2 className="font-display text-base font-extrabold text-[#282C3F]">
            Student Reservations & Counter QR Verification
          </h2>
          <p className="text-xs text-[#686B78]">
            Verify incoming student QR tokens in real time to prevent duplicate meal redemptions.
          </p>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#282C3F]">
          <input
            type="checkbox"
            checked={showAllMesses}
            onChange={(e) => setShowAllMesses(e.target.checked)}
            className="accent-[#FC8019]"
          />
          Show all campus reservations (demo view)
        </label>
      </div>

      <div className="rounded-2xl border border-[#E9E9EB] bg-white p-4">
        <div className="table-wrapper" tabIndex={0} role="region" aria-label="Partner reservations table">
          <table className="w-full min-w-[720px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E9E9EB] bg-[#F7F7F7] text-[#686B78]">
                <th className="p-3 font-bold">Student</th>
                <th className="p-3 font-bold">Kitchen / Dish</th>
                <th className="p-3 font-bold">Slot & Date</th>
                <th className="p-3 font-bold">Booked Time</th>
                <th className="p-3 font-bold">Status</th>
                <th className="p-3 font-bold">QR Action</th>
              </tr>
            </thead>
            <tbody>
              {list.map((res) => {
                const canRedeem = res.status === 'reserved' || res.status === 'swapped';
                return (
                  <tr key={res.id} className="border-b border-[#E9E9EB] last:border-0">
                    <th className="p-3 font-bold text-[#282C3F]">
                      {res.studentName}
                      <span className="block font-mono text-[10px] font-normal text-[#686B78]">
                        {res.qrToken}
                      </span>
                    </th>
                    <td className="p-3">
                      <span className="font-semibold text-[#282C3F]">{res.messName}</span>
                      <span className="block text-[#686B78]">{res.dishTitle}</span>
                    </td>
                    <td className="p-3">
                      {formatSlotLabel(res.slot)} • {formatDateShort(res.date)}
                    </td>
                    <td className="p-3 text-[#686B78]">{res.bookedAt}</td>
                    <td className="p-3">
                      <StatusBadge status={res.status} />
                    </td>
                    <td className="p-3">
                      {canRedeem ? (
                        <button
                          type="button"
                          onClick={() => redeemReservationQr(res.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#FC8019] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#E56E0C]"
                        >
                          <ScanLine className="h-3.5 w-3.5" aria-hidden="true" />
                          Verify QR
                        </button>
                      ) : (
                        <span className="text-[11px] text-[#686B78]">
                          {res.redeemedAt ?? '—'}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
