import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  Smartphone,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AdminLayout: React.FC = () => {
  const { state, loginAsRole, setMobilePreview, isMobileFrameChild } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const pendingCount = state.pendingMerchants.filter((m) => m.status === 'pending').length;
  const openComplaints = state.complaints.filter((c) => c.status !== 'resolved').length;

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
      isActive
        ? 'bg-[#FC8019] text-white shadow-xs'
        : 'text-[#282C3F] hover:bg-[#FFF3E8] hover:text-[#FC8019]'
    }`;

  const links = [
    { to: '/admin', label: 'Platform Overview', icon: LayoutDashboard, end: true },
    { to: '/admin/verification', label: 'Merchant Verification', icon: BadgeCheck, badge: pendingCount },
    { to: '/admin/directory', label: 'Messes & Students', icon: Users },
    { to: '/admin/disputes', label: 'Quality & Disputes', icon: AlertTriangle, badge: openComplaints },
  ];

  return (
    <div className="flex min-h-screen bg-[#F7F7F7] text-[#282C3F]">
      {/* Sidebar */}
      <aside className="hidden w-68 shrink-0 flex-col border-r border-[#E9E9EB] bg-white lg:flex">
        <div className="border-b border-[#E9E9EB] p-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#282C3F] text-white">
              <ShieldCheck className="h-5 w-5 text-[#FC8019]" />
            </div>
            <div>
              <p className="font-display text-sm font-extrabold">MessPass Ops</p>
              <p className="text-[11px] text-[#686B78]">Admin Governance Console</p>
            </div>
          </div>
        </div>

        <nav aria-label="Admin Sidebar" className="flex-1 space-y-1 p-4">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} end={item.end} className={navClass}>
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
                {item.badge ? (
                  <span className="rounded-full bg-[#282C3F] px-2 py-0.5 text-[10px] font-bold text-white">
                    {item.badge}
                  </span>
                ) : null}
              </NavLink>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-[#E9E9EB] p-4">
          {state.role !== 'admin' && (
            <button
              type="button"
              onClick={() => loginAsRole('admin')}
              className="w-full rounded-xl bg-[#FFF3E8] px-3 py-2 text-xs font-bold text-[#FC8019] hover:bg-[#FC8019] hover:text-white"
            >
              Activate Admin Session
            </button>
          )}
          <Link
            to="/"
            className="flex items-center justify-center gap-2 rounded-xl border border-[#E9E9EB] px-3 py-2 text-xs font-semibold text-[#282C3F] hover:border-[#FC8019]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Return to Student App
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-[#E9E9EB] bg-white px-4 py-3 sm:px-6">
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
              <h1 className="text-sm font-extrabold sm:text-base">
                Swiggy MessPass Admin Control Center
              </h1>
              <p className="text-[11px] text-[#686B78]">
                {state.campusHub} • Simulated Operations Environment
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
            <Link
              to="/"
              className="rounded-xl border border-[#E9E9EB] px-3 py-1.5 text-xs font-bold text-[#282C3F] hover:border-[#FC8019] lg:hidden"
            >
              Student View
            </Link>
          </div>
        </header>

        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div className="w-72 bg-white p-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#E9E9EB] pb-3">
                <span className="font-display text-sm font-extrabold">MessPass Ops</span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close admin menu"
                  className="rounded-lg p-1"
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
                      onClick={() => setDrawerOpen(false)}
                      className={navClass}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </span>
                    </NavLink>
                  );
                })}
              </nav>
            </div>
            <div className="flex-1 bg-black/40" onClick={() => setDrawerOpen(false)} />
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
