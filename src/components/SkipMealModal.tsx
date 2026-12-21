import React, { useEffect, useRef, useState } from 'react';
import { PauseCircle, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { MealReservation } from '../types';
import { formatDateShort, formatSlotLabel } from '../utils/format';

interface SkipMealModalProps {
  reservation: MealReservation | null;
  onClose: () => void;
}

export const SkipMealModal: React.FC<SkipMealModalProps> = ({ reservation, onClose }) => {
  const { skipMeal } = useApp();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [reason, setReason] = useState('Eating out / Travelling');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (reservation && !dialog.open) {
      dialog.showModal();
    } else if (!reservation && dialog.open) {
      dialog.close();
    }
  }, [reservation]);

  if (!reservation) {
    return <dialog ref={dialogRef} className="hidden" />;
  }

  const handleConfirm = async () => {
    await skipMeal(reservation.id, reason);
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="skip-modal-title"
      className="w-full max-w-md rounded-2xl shadow-2xl"
    >
      <div className="rounded-2xl bg-white p-6 text-[#282C3F]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#FC8019]">
              <PauseCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 id="skip-modal-title" className="text-base font-extrabold">
                Skip Upcoming {formatSlotLabel(reservation.slot)}?
              </h1>
              <p className="text-xs text-[#686B78]">
                {formatDateShort(reservation.date)} • {reservation.messName}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close skip dialog"
            className="rounded-lg p-1.5 text-[#686B78] hover:bg-[#F7F7F7]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 rounded-xl border border-[#267E3E]/25 bg-[#ECFDF3] p-3.5 text-xs text-[#282C3F]">
          <div className="flex items-center gap-1.5 font-bold text-[#267E3E]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Demo Skip & Credit-Save Policy
          </div>
          <p className="mt-1 leading-relaxed text-[#282C3F]/85">
            Because you are skipping before the cutoff ({reservation.cancellationDeadline}),{' '}
            <strong>1 meal credit will be saved back</strong> to your active MessPass and your seat
            will be released for waitlisted students.
          </p>
        </div>

        <div className="mt-4">
          <label htmlFor="skip-reason" className="block text-xs font-semibold text-[#282C3F]">
            Optional Reason (helps mess prep accuracy)
          </label>
          <select
            id="skip-reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#E9E9EB] bg-white px-3 py-2.5 text-sm focus:border-[#FC8019] focus:outline-none"
          >
            <option>Eating out / Travelling</option>
            <option>Late lab / exam schedule</option>
            <option>Fasting / Health</option>
            <option>Going home for the weekend</option>
          </select>
        </div>

        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            autoFocus
            onClick={onClose}
            className="rounded-xl border border-[#E9E9EB] px-4 py-2.5 text-xs font-bold text-[#686B78] hover:bg-[#F7F7F7]"
          >
            Keep Meal
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="rounded-xl bg-[#FC8019] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#E56E0C]"
          >
            Confirm Skip & Save Credit
          </button>
        </div>
      </div>
    </dialog>
  );
};
