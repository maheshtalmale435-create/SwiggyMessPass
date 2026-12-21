import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, QrCode, ScanLine, ShieldCheck, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { QrCodeSvg } from '../components/QrCodeSvg';
import { StatusBadge } from '../components/StatusBadge';
import { formatDateShort, formatSlotLabel } from '../utils/format';

export const OrdersAndQrPage: React.FC = () => {
  const { state, redeemReservationQr, submitMealReview } = useApp();
  const [searchParams] = useSearchParams();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [scanFeedback, setScanFeedback] = useState<string | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const effectiveId =
    selectedId ??
    searchParams.get('id') ??
    state.reservations.find((r) => r.status === 'reserved' || r.status === 'swapped')?.id ??
    state.reservations[0]?.id ??
    '';

  const activePass =
    state.reservations.find((r) => r.id === effectiveId) ?? state.reservations[0] ?? null;

  const isAlreadyRated = activePass
    ? state.ratedReservationIds.includes(activePass.id)
    : false;

  const handleSimulateScan = async () => {
    if (!activePass) return;
    const res = await redeemReservationQr(activePass.id);
    setScanFeedback(res.message);
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePass) return;
    await submitMealReview(activePass.id, reviewRating, reviewComment);
    setReviewComment('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-3 border-b border-[#E9E9EB] pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#282C3F] sm:text-3xl">
            Orders & Digital QR Meal Pass
          </h1>
          <p className="mt-1 text-sm text-[#686B78]">
            Show your QR token at the mess counter to redeem your reserved meal.
          </p>
        </div>
        <Link
          to="/reserve"
          className="rounded-xl bg-[#FC8019] px-4 py-2.5 text-center text-xs font-bold text-white hover:bg-[#E56E0C]"
        >
          + Book Another Meal
        </Link>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left: Digital Meal Pass Card */}
        <div className="lg:col-span-5">
          {activePass ? (
            <div className="space-y-5">
              <div className="overflow-hidden rounded-3xl border border-[#E9E9EB] bg-white shadow-lg">
                <div className="bg-[#282C3F] p-5 text-white">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-[#FC8019] uppercase">
                      <QrCode className="h-4 w-4" aria-hidden="true" />
                      Digital Meal Pass
                    </span>
                    <StatusBadge status={activePass.status} />
                  </div>
                  <h2 className="font-display mt-3 text-xl font-extrabold">
                    {activePass.messName}
                  </h2>
                  <p className="mt-0.5 text-xs text-white/75">{activePass.dishTitle}</p>
                </div>

                <div className="p-6 text-center">
                  <QrCodeSvg
                    token={activePass.qrToken}
                    size={196}
                    redeemed={activePass.status === 'redeemed'}
                    scanning={activePass.status === 'reserved' || activePass.status === 'swapped'}
                  />

                  <p className="mt-3 font-mono text-xs font-bold tracking-wider text-[#686B78]">
                    {activePass.qrToken}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-[#F7F7F7] p-4 text-left text-xs">
                    <div>
                      <span className="text-[11px] text-[#686B78]">Student Name</span>
                      <p className="font-bold text-[#282C3F]">{activePass.studentName}</p>
                    </div>
                    <div>
                      <span className="text-[11px] text-[#686B78]">Subscription ID</span>
                      <p className="font-bold text-[#282C3F]">{activePass.subscriptionId}</p>
                    </div>
                    <div>
                      <span className="text-[11px] text-[#686B78]">Meal Type</span>
                      <p className="font-bold text-[#282C3F]">{formatSlotLabel(activePass.slot)}</p>
                    </div>
                    <div>
                      <span className="text-[11px] text-[#686B78]">Reservation Date</span>
                      <p className="font-bold text-[#282C3F]">{formatDateShort(activePass.date)}</p>
                    </div>
                  </div>

                  {activePass.redeemedAt && (
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#267E3E]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Redeemed at {activePass.redeemedAt}
                    </p>
                  )}

                  {scanFeedback && (
                    <p className="mt-2 text-xs font-semibold text-[#686B78]">{scanFeedback}</p>
                  )}

                  <button
                    type="button"
                    onClick={handleSimulateScan}
                    className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold transition ${
                      activePass.status === 'redeemed'
                        ? 'border border-[#E9E9EB] bg-[#F7F7F7] text-[#686B78]'
                        : 'bg-[#FC8019] text-white hover:bg-[#E56E0C]'
                    }`}
                  >
                    <ScanLine className="h-4 w-4" aria-hidden="true" />
                    {activePass.status === 'redeemed'
                      ? 'Test Duplicate Scan (Already Redeemed)'
                      : 'Simulate Scan & Verify Meal'}
                  </button>

                  <p className="mt-2.5 flex items-center justify-center gap-1 text-[11px] text-[#686B78]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#267E3E]" aria-hidden="true" />
                    Single-use QR prevents duplicate redemption at counter.
                  </p>
                </div>
              </div>

              {/* Rate Redeemed Meal */}
              {activePass.status === 'redeemed' && (
                <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
                  {isAlreadyRated ? (
                    <div className="flex items-center gap-2 text-xs font-bold text-[#267E3E]">
                      <CheckCircle2 className="h-4 w-4" />
                      You rated this meal! Review published to {activePass.messName}.
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitReview} className="space-y-3">
                      <p className="text-sm font-extrabold text-[#282C3F]">
                        How was your meal at {activePass.messName}?
                      </p>
                      <div className="flex gap-1.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setReviewRating(star)}
                            aria-label={`Rate ${star} stars`}
                            className="rounded-lg p-1"
                          >
                            <Star
                              className={`h-6 w-6 ${
                                star <= reviewRating
                                  ? 'fill-[#FC8019] text-[#FC8019]'
                                  : 'text-[#D4D5D9]'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                      <textarea
                        rows={2}
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Share taste, portion size, or hygiene feedback..."
                        className="w-full rounded-xl border border-[#E9E9EB] px-3 py-2 text-xs focus:border-[#FC8019] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="w-full rounded-xl bg-[#282C3F] py-2.5 text-xs font-bold text-white hover:bg-[#FC8019]"
                      >
                        Submit Meal Review
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#D4D5D9] p-10 text-center text-sm text-[#686B78]">
              No meal reservations yet.
            </div>
          )}
        </div>

        {/* Right: Reservations List */}
        <div className="lg:col-span-7">
          <h2 className="font-display text-lg font-extrabold text-[#282C3F]">
            Your Reservations ({state.reservations.length})
          </h2>
          <div className="mt-4 space-y-3">
            {state.reservations.map((res) => {
              const selected = activePass?.id === res.id;
              return (
                <button
                  key={res.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(res.id);
                    setScanFeedback(null);
                  }}
                  className={`flex w-full flex-col justify-between gap-3 rounded-2xl border p-4 text-left transition sm:flex-row sm:items-center ${
                    selected
                      ? 'border-[#FC8019] bg-[#FFF3E8]/50 ring-1 ring-[#FC8019]'
                      : 'border-[#E9E9EB] bg-white hover:border-[#D4D5D9]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-extrabold text-[#282C3F]">{res.messName}</span>
                      <StatusBadge status={res.status} />
                    </div>
                    <p className="mt-1 truncate text-xs font-medium text-[#282C3F]">
                      {res.dishTitle}
                    </p>
                    <p className="mt-1 text-[11px] text-[#686B78]">
                      {formatDateShort(res.date)} • {formatSlotLabel(res.slot)} • Token: {res.qrToken}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-xl bg-[#F7F7F7] px-3 py-1.5 text-xs font-bold text-[#282C3F]">
                    {selected ? 'Showing QR' : 'View Pass →'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
