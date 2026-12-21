import React, { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  LayoutDashboard,
  MapPin,
  Menu,
  ShieldCheck,
  Smartphone,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AdminLayout: React.FC = () => {
  const { state, backendConnected, loginAsRole, setMobilePreview, isMobileFrameChild } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  const pendingCount = state.pendingMerchants.filter((m) => m.status === 'pending').length;
  const openComplaints = state.complaints.filter((c) => c.status !== 'resolved').length;

  const links = [
    { to: '/admin', label: 'Platform Overview', icon: LayoutDashboard, end: true },
    { to: '/admin/verification', label: 'Merchant Verification', icon: BadgeCheck, badge: pendingCount },
    { to: '/admin/directory', label: 'Messes & Students', icon: Users },
    { to: '/admin/disputes', label: 'Quality & Disputes', icon: AlertTriangle, badge: openComplaints },
  ];

  const renderNavLinks = (onNavigate?: () => void) =>
    links.map((item) => {
      const Icon = item.icon;
      const active = item.end
        ? location.pathname === item.to
        : location.pathname.startsWith(item.to);
      return (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          onClick={onNavigate}
          className={`relative flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
            active ? 'text-white' : 'text-white/75 hover:bg-white/10 hover:text-white'
          }`}
        >
          {active && (
            <motion.span
              layoutId="admin-nav-pill"
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              className="absolute inset-0 rounded-xl bg-[#FC8019] shadow-xs"
            />
          )}
          <span className="relative z-10 flex items-center gap-3">
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{item.label}</span>
          </span>
          {item.badge ? (
            <span
              className={`relative z-10 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                active ? 'bg-white text-[#FC8019]' : 'bg-[#FC8019] text-white'
              }`}
            >
              {item.badge}
            </span>
          ) : null}
        </NavLink>
      );
    });

  return (
    <div className="flex min-h-screen bg-[#F7F7F7] text-[#282C3F]">
      {/* Dark Slate Sidebar matching Swiggy MessPass Partner & Brand Theme */}
      <aside className="hidden w-68 shrink-0 flex-col bg-[#282C3F] text-white lg:flex">
        <div className="border-b border-white/10 p-5">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FC8019] text-white shadow-sm">
              <span className="font-display text-lg font-extrabold leading-none">M</span>
            </div>
            <div>
              <p className="font-display text-sm font-extrabold">
                Swiggy <span className="text-[#FC8019]">MessPass</span>
              </p>
              <p className="text-[11px] text-white/65">Admin Operations Console</p>
            </div>
          </Link>

          <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-[11px] font-semibold text-white/90">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FC8019]" aria-hidden="true" />
            <span className="truncate">{state.campusHub.split(',')[0]}</span>
          </div>
        </div>

        <nav aria-label="Admin Sidebar" className="flex-1 space-y-1.5 p-4">
          {renderNavLinks()}
        </nav>

        <div className="space-y-2 border-t border-white/10 p-4">
          {state.role !== 'admin' && (
            <button
              type="button"
              onClick={() => loginAsRole('admin')}
              className="w-full rounded-xl bg-[#FC8019] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#E56E0C]"
            >
              Activate Admin Session
            </button>
          )}
          <Link
            to="/partner"
            className="flex items-center justify-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white/90 hover:bg-white/15"
          >
            Switch to Partner Portal
          </Link>
          <Link
            to="/"
            className="flex items-center justify-center gap-2 rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold text-white/90 hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Student App
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E9E9EB] bg-white/95 px-4 py-3 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open admin menu"
              className="rounded-xl border border-[#E9E9EB] p-2 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
                <h1 className="font-display text-sm font-extrabold sm:text-base">
                  MessPass Admin Control Center
                </h1>
              </div>
              <p className="text-[11px] text-[#686B78]">
                {state.campusHub} • Governance, Hygiene Audits &amp; Disputes
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {backendConnected && (
              <span className="hidden items-center gap-1.5 rounded-full bg-[#ECFDF3] px-2.5 py-1 text-[11px] font-bold text-[#267E3E] sm:inline-flex">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#267E3E]" />
                Live API
              </span>
            )}
            {!isMobileFrameChild && (
              <button
                type="button"
                onClick={() => setMobilePreview(true)}
                className="hidden items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#FC8019]/40 bg-[#FFF3E8] px-3 py-1.5 text-xs font-bold text-[#FC8019] transition hover:bg-[#FC8019] hover:text-white md:inline-flex"
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                Mobile View
              </button>
            )}
            <Link
              to="/"
              className="shrink-0 whitespace-nowrap rounded-xl border border-[#E9E9EB] px-3 py-1.5 text-xs font-bold text-[#282C3F] hover:border-[#FC8019] hover:text-[#FC8019] lg:hidden"
            >
              Student
            </Link>
          </div>
        </header>

        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div className="w-72 bg-[#282C3F] p-4 text-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-display text-sm font-extrabold">
                  Swiggy <span className="text-[#FC8019]">MessPass</span> Admin
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close admin menu"
                  className="rounded-lg p-1 text-white/80"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="mt-4 space-y-1.5">{renderNavLinks(() => setDrawerOpen(false))}</nav>
            </div>
            <div className="flex-1 bg-black/40" onClick={() => setDrawerOpen(false)} />
          </div>
        )}

        <main className="flex-1 p-4 pb-20 sm:p-6 lg:pb-6">
          <Outlet />
        </main>

        {/* Mobile Admin Bottom Navigation */}
        <nav
          aria-label="Admin mobile navigation"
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
