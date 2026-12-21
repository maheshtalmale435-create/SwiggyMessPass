import React from 'react';
import { Lock, Unlock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { MealSlot } from '../../types';
import { formatSlotLabel } from '../../utils/format';

const SLOTS: MealSlot[] = ['breakfast', 'lunch', 'snacks', 'dinner'];

export const PartnerCapacityPage: React.FC = () => {
  const { state, updateMessSlotCapacity } = useApp();
  const mess = state.messes.find((m) => m.id === state.partnerMessId) ?? state.messes[0];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
        <h2 className="font-display text-base font-extrabold text-[#282C3F]">
          Slot Capacity & Cutoff Controls — {mess.name}
        </h2>
        <p className="mt-1 text-xs text-[#686B78]">
          Manage Lunch, Dinner, Breakfast, and Snacks independently. Changes reflect immediately in
          the student reservation portal.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {SLOTS.map((slot) => {
          const data = mess.slots[slot];
          const remaining = Math.max(0, data.capacity - data.reserved);
          const pct = Math.round((data.reserved / Math.max(1, data.capacity)) * 100);

          return (
            <div key={slot} className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
              <div className="flex items-center justify-between border-b border-[#E9E9EB] pb-3">
                <div>
                  <h3 className="text-base font-extrabold text-[#282C3F]">{formatSlotLabel(slot)}</h3>
                  <p className="text-xs text-[#686B78]">{data.servingHours}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateMessSlotCapacity(mess.id, slot, { isClosed: !data.isClosed })
                  }
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold ${
                    data.isClosed
                      ? 'bg-[#FEF2F2] text-[#E23744]'
                      : 'bg-[#ECFDF3] text-[#267E3E]'
                  }`}
                >
                  {data.isClosed ? (
                    <>
                      <Lock className="h-3.5 w-3.5" /> Slot Closed
                    </>
                  ) : (
                    <>
                      <Unlock className="h-3.5 w-3.5" /> Open for Booking
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`cap-${slot}`} className="block text-xs font-semibold text-[#282C3F]">
                    Max Meal Capacity
                  </label>
                  <input
                    id={`cap-${slot}`}
                    type="number"
                    min={10}
                    max={250}
                    value={data.capacity}
                    onChange={(e) =>
                      updateMessSlotCapacity(mess.id, slot, {
                        capacity: Math.max(10, Number(e.target.value)),
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-[#E9E9EB] px-3 py-2 text-sm font-bold"
                  />
                </div>
                <div>
                  <label htmlFor={`min-${slot}`} className="block text-xs font-semibold text-[#282C3F]">
                    Min Viable Bookings
                  </label>
                  <input
                    id={`min-${slot}`}
                    type="number"
                    min={5}
                    max={100}
                    value={data.minViable}
                    onChange={(e) =>
                      updateMessSlotCapacity(mess.id, slot, {
                        minViable: Math.max(5, Number(e.target.value)),
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-[#E9E9EB] px-3 py-2 text-sm font-bold"
                  />
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-[#F7F7F7] p-3 text-xs">
                <div className="flex justify-between font-semibold">
                  <span>Booked: {data.reserved}</span>
                  <span>Remaining: {remaining}</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E9E9EB]">
                  <div
                    className="h-full rounded-full bg-[#FC8019]"
                    style={{ width: `${Math.min(100, pct)}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
