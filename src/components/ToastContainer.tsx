import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="fixed bottom-20 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2.5 md:bottom-6"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.variant === 'success'
            ? CheckCircle2
            : toast.variant === 'error'
              ? AlertCircle
              : Info;
        const accent =
          toast.variant === 'success'
            ? 'border-l-[#267E3E] text-[#267E3E]'
            : toast.variant === 'error'
              ? 'border-l-[#E23744] text-[#E23744]'
              : 'border-l-[#FC8019] text-[#FC8019]';

        return (
          <div
            key={toast.id}
            className={`flex items-start gap-3 rounded-xl border border-[#E9E9EB] border-l-4 bg-white p-3.5 shadow-lg ${accent}`}
          >
            <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#282C3F]">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-[#686B78]">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="rounded-md p-1 text-[#686B78] hover:bg-[#F7F7F7] hover:text-[#282C3F]"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
