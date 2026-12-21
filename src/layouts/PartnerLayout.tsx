import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  ArrowLeft,
  BarChart3,
  CalendarCheck,
  ChefHat,
  Gauge,
  LayoutDashboard,
  Menu,
  Smartphone,
  Store,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const PartnerLayout: React.FC = () => {
  const { state, setPartnerMessId, loginAsRole, setMobilePreview, isMobileFrameChild } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeMess =
    state.messes.find((m) => m.id === state.partnerMessId) ?? state.messes[0];

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
      isActive
        ? 'bg-[#FC8019] text-white shadow-xs'
        : 'text-white/80 hover:bg-white/10 hover:text-white'
    }`;

  const links = [
    { to: '/partner', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/partner/menu', label: 'Menu Management', icon: ChefHat },
    { to: '/partner/reservations', label: 'Reservations & QR', icon: CalendarCheck },
    { to: '/partner/capacity', label: 'Capacity Controls', icon: Gauge },
    { to: '/partner/forecast', label: 'Demand Forecasting', icon: BarChart3 },
  ];

  return (
    <div className="flex min-h-screen bg-[#F7F7F7] text-[#282C3F]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-68 shrink-0 flex-col bg-[#282C3F] text-white lg:flex">
        <div className="border-b border-white/10 p-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FC8019] text-white">
              <Store className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-extrabold">MessPartner Hub</p>
              <p className="text-[11px] text-white/65">Swiggy MessPass Merchant</p>
            </div>
          </div>

          <label htmlFor="partner-mess-select" className="mt-4 block text-[10px] font-bold tracking-wider text-white/60 uppercase">
            Active Kitchen
          </label>
          <select
            id="partner-mess-select"
            value={activeMess.id}
            onChange={(e) => setPartnerMessId(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white focus:border-[#FC8019] focus:outline-none"
          >
            {state.messes.map((m) => (
              <option key={m.id} value={m.id} className="text-[#282C3F]">
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <nav aria-label="Partner Sidebar" className="flex-1 space-y-1 p-4">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} end={item.end} className={navClass}>
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-white/10 p-4">
          {state.role !== 'partner' && (
            <button
              type="button"
              onClick={() => loginAsRole('partner')}
              className="w-full rounded-xl bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/20"
            >
              Simulate Partner Login
            </button>
          )}
          <Link
            to="/"
            className="flex items-center justify-center gap-2 rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold text-white/90 hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Student App
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-[#E9E9EB] bg-white px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open partner menu"
              className="rounded-xl border border-[#E9E9EB] p-2 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-sm font-extrabold text-[#282C3F] sm:text-base">
                {activeMess.name}
              </h1>
              <p className="text-[11px] text-[#686B78]">
                {activeMess.area} • Hygiene {activeMess.hygieneScore}% • Partner Portal (Demo)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {!isMobileFrameChild && (
              <button
                type="button"
                onClick={() => setMobilePreview(true)}
                className="hidden items-center gap-1.5 rounded-xl border border-[#FC8019]/40 bg-[#FFF3E8] px-3 py-1.5 text-xs font-bold text-[#FC8019] hover:bg-[#FC8019] hover:text-white md:inline-flex"
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                Mobile View
              </button>
            )}
            <span className="hidden rounded-full bg-[#ECFDF3] px-3 py-1 text-xs font-bold text-[#267E3E] sm:inline-flex">
              FSSAI Verified Partner
            </span>
            <Link
              to="/"
              className="shrink-0 whitespace-nowrap rounded-xl border border-[#E9E9EB] px-3 py-1.5 text-xs font-bold text-[#282C3F] hover:border-[#FC8019] hover:text-[#FC8019] lg:hidden"
            >
              Student
            </Link>
          </div>
        </header>

        {/* Mobile Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div className="w-72 bg-[#282C3F] p-4 text-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-display text-sm font-extrabold">MessPartner Hub</span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close partner menu"
                  className="rounded-lg p-1 text-white/80"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="mt-4 space-y-1">
                {links.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={() => setSidebarOpen(false)}
                      className={navClass}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </nav>
            </div>
            <div className="flex-1 bg-black/40" onClick={() => setSidebarOpen(false)} />
          </div>
        )}

        <main className="flex-1 p-4 pb-20 sm:p-6 lg:pb-6">
          <Outlet />
        </main>

        {/* Mobile Partner Bottom Navigation */}
        <nav
          aria-label="Partner mobile navigation"
          className="fixed inset-x-0 bottom-0 z-40 flex border-t border-[#E9E9EB] bg-white/95 backdrop-blur-md lg:hidden"
        >
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-bold ${
                    isActive ? 'text-[#FC8019]' : 'text-[#686B78]'
                  }`
                }
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="truncate">{item.label.split(' ')[0]}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
