import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeftRight, CheckCircle2, MapPin, Star, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { MealReservation } from '../types';
import { formatDateShort, formatSlotLabel } from '../utils/format';

interface SwapMealModalProps {
  reservation: MealReservation | null;
  onClose: () => void;
}

export const SwapMealModal: React.FC<SwapMealModalProps> = ({ reservation, onClose }) => {
  const { state, swapMeal } = useApp();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedMessId, setSelectedMessId] = useState<string>('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (reservation && !dialog.open) {
      setSelectedMessId('');
      dialog.showModal();
    } else if (!reservation && dialog.open) {
      dialog.close();
    }
  }, [reservation]);

  if (!reservation) {
    return <dialog ref={dialogRef} className="hidden" />;
  }

  const currentMess = state.messes.find((m) => m.id === reservation.messId);
  const alternatives = state.messes.filter((m) => {
    if (m.id === reservation.messId) return false;
    if (currentMess && m.campusHub !== currentMess.campusHub) return false;
    const slot = m.slots[reservation.slot];
    return !slot.isClosed && slot.capacity - slot.reserved > 0;
  });

  const chosenMess = alternatives.find((m) => m.id === selectedMessId) ?? alternatives[0];
  const chosenDish = chosenMess
    ? state.menuItems.find((item) => item.messId === chosenMess.id && item.slot === reservation.slot)?.name ??
      chosenMess.todayPreview
    : '';
  const priceDiff = chosenMess
    ? Math.max(0, chosenMess.pricePerMeal - (currentMess?.pricePerMeal ?? chosenMess.pricePerMeal))
    : 0;

  const handleConfirm = async () => {
    if (!chosenMess) return;
    const res = await swapMeal({
      reservationId: reservation.id,
      targetMessId: chosenMess.id,
      targetDishTitle: chosenDish,
    });
    if (res.ok) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="swap-modal-title"
      className="w-full max-w-2xl rounded-2xl shadow-2xl"
    >
      <div className="max-h-[85dvh] overflow-y-auto rounded-2xl bg-white p-6 text-[#282C3F]">
        <div className="flex items-start justify-between gap-4 border-b border-[#E9E9EB] pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-bold text-[#1D4ED8]">
              <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
              Meal Swap • {formatDateShort(reservation.date)} ({formatSlotLabel(reservation.slot)})
            </span>
            <h1 id="swap-modal-title" className="mt-2 text-lg font-extrabold">
              Swap from {reservation.messName}
            </h1>
            <p className="text-xs text-[#686B78]">
              Choose another verified mess with open slots. Your meal credit transfers automatically.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close swap dialog"
            className="rounded-lg p-1.5 text-[#686B78] hover:bg-[#F7F7F7]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {alternatives.length === 0 ? (
            <p className="rounded-xl bg-[#F7F7F7] p-4 text-sm text-[#686B78]">
              No alternative messes currently have open seats for this slot.
            </p>
          ) : (
            alternatives.map((mess) => {
              const slot = mess.slots[reservation.slot];
              const avail = slot.capacity - slot.reserved;
              const diff = Math.max(0, mess.pricePerMeal - (currentMess?.pricePerMeal ?? mess.pricePerMeal));
              const dish =
                state.menuItems.find((item) => item.messId === mess.id && item.slot === reservation.slot)?.name ??
                mess.todayPreview;
              const isSelected = (chosenMess?.id ?? '') === mess.id;

              return (
                <button
                  key={mess.id}
                  type="button"
                  onClick={() => setSelectedMessId(mess.id)}
                  className={`flex w-full items-start gap-3.5 rounded-2xl border p-3.5 text-left transition ${
                    isSelected
                      ? 'border-[#FC8019] bg-[#FFF3E8]/50 ring-1 ring-[#FC8019]'
                      : 'border-[#E9E9EB] hover:border-[#D4D5D9]'
                  }`}
                >
                  <img
                    src={mess.image}
                    alt={mess.name}
                    className="h-16 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="truncate text-sm font-bold text-[#282C3F]">{mess.name}</h2>
                      <span className="inline-flex items-center gap-1 rounded bg-[#267E3E] px-1.5 py-0.5 text-[11px] font-bold text-white">
                        <Star className="h-3 w-3 fill-white" aria-hidden="true" />
                        {mess.rating}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-xs font-medium text-[#282C3F]">{dish}</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[11px] text-[#686B78]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-[#FC8019]" aria-hidden="true" />
                        {mess.distanceKm} km
                      </span>
                      <span className="font-semibold text-[#267E3E]">{avail} slots open</span>
                      <span className="font-semibold text-[#282C3F]">
                        {diff === 0 ? 'No extra charge (1 credit)' : `+₹${diff} upgrade diff`}
                      </span>
                    </div>
                  </div>
                  {isSelected && (
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#FC8019]" aria-hidden="true" />
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9E9EB] pt-4">
          <div className="text-xs text-[#686B78]">
            {chosenMess && (
              <>
                Credit difference:{' '}
                <strong className="text-[#282C3F]">
                  {priceDiff === 0 ? '₹0 (Same-tier swap)' : `₹${priceDiff} from wallet`}
                </strong>
              </>
            )}
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E9E9EB] px-4 py-2.5 text-xs font-bold text-[#686B78] hover:bg-[#F7F7F7]"
            >
              Keep Current Mess
            </button>
            <button
              type="button"
              disabled={!chosenMess}
              onClick={handleConfirm}
              className="rounded-xl bg-[#FC8019] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#E56E0C] disabled:opacity-50"
            >
              Confirm Swap
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
};
