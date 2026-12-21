import React from 'react';
import { AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminDisputesPage: React.FC = () => {
  const { state, updateComplaintStatus, reviewRefundRequest } = useApp();

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Food Quality & Student Complaints */}
      <div className="space-y-4">
        <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
          <h2 className="font-display flex items-center gap-2 text-base font-extrabold text-[#282C3F]">
            <AlertTriangle className="h-4 w-4 text-[#E23744]" aria-hidden="true" />
            Food Quality Reports & Complaints
          </h2>
          <p className="mt-1 text-xs text-[#686B78]">
            Monitor hygiene flags, portion feedback, and counter QR issues.
          </p>
        </div>

        {state.complaints.map((c) => (
          <div key={c.id} className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="rounded bg-[#FFF3E8] px-2 py-0.5 text-[10px] font-bold text-[#FC8019] uppercase">
                  {c.category} • {c.severity}
                </span>
                <h3 className="mt-1.5 text-sm font-extrabold text-[#282C3F]">{c.messName}</h3>
                <p className="text-[11px] text-[#686B78]">
                  Reported by {c.studentName} • {c.createdAt}
                </p>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize ${
                  c.status === 'resolved'
                    ? 'bg-[#ECFDF3] text-[#267E3E]'
                    : c.status === 'investigating'
                      ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                      : 'bg-[#FEF2F2] text-[#E23744]'
                }`}
              >
                {c.status}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#282C3F]">{c.description}</p>
            {c.status !== 'resolved' && (
              <div className="mt-4 flex gap-2">
                {c.status === 'open' && (
                  <button
                    type="button"
                    onClick={() => updateComplaintStatus(c.id, 'investigating')}
                    className="rounded-xl border border-[#1D4ED8]/30 px-3 py-1.5 text-xs font-bold text-[#1D4ED8] hover:bg-[#EFF6FF]"
                  >
                    Mark Investigating
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => updateComplaintStatus(c.id, 'resolved')}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#267E3E] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#1E6330]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Resolve Dispute
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Refund Requests */}
      <div className="space-y-4">
        <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
          <h2 className="font-display flex items-center gap-2 text-base font-extrabold text-[#282C3F]">
            <RefreshCw className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
            Student Refund Requests (Demo)
          </h2>
          <p className="mt-1 text-xs text-[#686B78]">
            Approve prorated pass refunds or kitchen cancellation compensations.
          </p>
        </div>

        {state.refundRequests.map((req) => (
          <div key={req.id} className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold text-[#282C3F]">
                  {req.studentName} • ₹{req.amountInr}
                </h3>
                <p className="text-[11px] text-[#686B78]">
                  Sub {req.subscriptionId} • {req.creditsToRestore} credits • {req.requestedAt}
                </p>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize ${
                  req.status === 'approved'
                    ? 'bg-[#ECFDF3] text-[#267E3E]'
                    : req.status === 'declined'
                      ? 'bg-[#FEF2F2] text-[#E23744]'
                      : 'bg-[#FFF3E8] text-[#FC8019]'
                }`}
              >
                {req.status}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#282C3F]">{req.reason}</p>

            {req.status === 'pending' && (
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => reviewRefundRequest(req.id, 'declined')}
                  className="rounded-xl border border-[#E23744]/40 px-3.5 py-1.5 text-xs font-bold text-[#E23744] hover:bg-[#FEF2F2]"
                >
                  Decline
                </button>
                <button
                  type="button"
                  onClick={() => reviewRefundRequest(req.id, 'approved')}
                  className="rounded-xl bg-[#FC8019] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#E56E0C]"
                >
                  Approve ₹{req.amountInr} Refund
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
