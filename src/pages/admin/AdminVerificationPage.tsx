import React from 'react';
import { CheckCircle2, ShieldCheck, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminVerificationPage: React.FC = () => {
  const { state, reviewPendingMerchant } = useApp();

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
        <h2 className="font-display text-base font-extrabold text-[#282C3F]">
          Merchant Verification Queue
        </h2>
        <p className="text-xs text-[#686B78]">
          Verify FSSAI registration numbers, kitchen hygiene audits, and capacity readiness before
          onboarding new messes.
        </p>
      </div>

      <div className="space-y-4">
        {state.pendingMerchants.map((m) => (
          <div
            key={m.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E9E9EB] bg-white p-5 md:flex-row md:items-center"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-extrabold text-[#282C3F]">{m.messName}</h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                    m.status === 'approved'
                      ? 'bg-[#ECFDF3] text-[#267E3E]'
                      : m.status === 'rejected'
                        ? 'bg-[#FEF2F2] text-[#E23744]'
                        : 'bg-[#FFF3E8] text-[#FC8019]'
                  }`}
                >
                  {m.status}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#686B78]">
                Owner: <strong className="text-[#282C3F]">{m.ownerName}</strong> • {m.area} ({m.campusHub})
              </p>
              <div className="mt-2 flex flex-wrap gap-3 text-xs">
                <span className="inline-flex items-center gap-1 font-semibold text-[#267E3E]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Audit Score: {m.hygieneAuditScore}%
                </span>
                <span className="text-[#686B78]">{m.fssaiNumber}</span>
                <span className="text-[#686B78]">Proposed Cap: {m.capacityProposed} meals/slot</span>
                <span className="text-[#686B78]">Submitted: {m.submittedAt}</span>
              </div>
            </div>

            {m.status === 'pending' && (
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => reviewPendingMerchant(m.id, 'rejected')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E23744]/40 px-3.5 py-2 text-xs font-bold text-[#E23744] hover:bg-[#FEF2F2]"
                >
                  <XCircle className="h-4 w-4" aria-hidden="true" />
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => reviewPendingMerchant(m.id, 'approved')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#267E3E] px-4 py-2 text-xs font-bold text-white hover:bg-[#1E6330]"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Approve Partner
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
