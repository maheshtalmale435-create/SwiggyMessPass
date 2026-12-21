import React, { useState } from 'react';
import { Monitor, RotateCw, Smartphone, Wifi } from 'lucide-react';
import { useApp } from '../context/AppContext';

const QUICK_ROUTES = [
  { path: '/', label: 'Home' },
  { path: '/explore', label: 'Explore' },
  { path: '/plans', label: 'Plans' },
  { path: '/subscription', label: 'My Pass' },
  { path: '/reserve', label: 'Reserve' },
  { path: '/orders', label: 'QR Pass' },
  { path: '/wallet', label: 'Wallet' },
  { path: '/partner', label: 'Partner' },
  { path: '/admin', label: 'Admin' },
];

export const MobilePreviewShell: React.FC = () => {
  const { setMobilePreview, backendConnected } = useApp();
  const [frameRoute, setFrameRoute] = useState(
    () => window.location.hash.replace(/^#/, '') || '/'
  );
  const [reloadKey, setReloadKey] = useState(0);

  const basePath = window.location.pathname || '/';
  const iframeSrc = `${basePath}?view=mobile&r=${reloadKey}#${frameRoute}`;

  return (
    <div className="flex min-h-screen flex-col bg-[#1F2230] text-white">
      {/* Top Preview Control Bar */}
      <header className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#282C3F] px-4 py-2.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FC8019] text-white">
            <Smartphone className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-display truncate text-xs font-extrabold sm:text-sm">
                Swiggy <span className="text-[#FC8019]">MessPass</span> Mobile
              </span>
              <span className="hidden items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[#4ADE80] sm:inline-flex">
                <Wifi className="h-3 w-3" aria-hidden="true" />
                {backendConnected ? 'API Live' : 'Demo'}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Mobile Route Jumpers */}
        <div className="hidden items-center gap-1 overflow-x-auto no-scrollbar md:flex">
          {QUICK_ROUTES.map((r) => (
            <button
              key={r.path}
              type="button"
              onClick={() => setFrameRoute(r.path)}
              className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                frameRoute === r.path
                  ? 'bg-[#FC8019] text-white'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            title="Reload mobile frame"
            aria-label="Reload mobile frame"
            className="rounded-xl border border-white/15 bg-white/5 p-2 text-white/80 hover:bg-white/15"
          >
            <RotateCw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setMobilePreview(false)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-[#282C3F] shadow-sm transition hover:bg-[#FFF3E8] hover:text-[#FC8019]"
          >
            <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
            Desktop View
          </button>
        </div>
      </header>

      {/* Centered Smartphone Frame */}
      <div className="flex flex-1 items-center justify-center p-3 sm:p-5">
        <div className="relative w-[398px] max-w-full rounded-[42px] border-[6px] border-[#3C4057] bg-[#11131C] p-2 shadow-[0_28px_80px_rgba(0,0,0,0.6)]">
          {/* Top Phone Speaker & Status Bar */}
          <div className="flex items-center justify-between rounded-t-[30px] bg-white px-6 pb-1.5 pt-2 text-[11px] font-bold text-[#282C3F]">
            <span>5:57</span>
            <div className="h-4 w-24 rounded-full bg-[#11131C]" aria-hidden="true" />
            <span>5G • 94%</span>
          </div>

          <iframe
            title="Swiggy MessPass Mobile Preview"
            src={iframeSrc}
            className="h-[min(720px,calc(100dvh-145px))] w-full rounded-b-[30px] bg-white"
          />
          <div className="pointer-events-none flex justify-center bg-transparent py-1">
            <div className="h-1 w-28 rounded-full bg-white/30" />
          </div>
        </div>
      </div>
    </div>
  );
};
