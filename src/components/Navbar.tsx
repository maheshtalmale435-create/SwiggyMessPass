import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Bell,
  ChevronDown,
  LogOut,
  MapPin,
  Menu,
  Mic,
  Search,
  ShieldCheck,
  Smartphone,
  Store,
  User,
  Wallet,
  X,
} from 'lucide-react';
import { CAMPUS_HUBS } from '../data/mockData';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const {
    state,
    backendConnected,
    searchQuery,
    setSearchQuery,
    setMobilePreview,
    isMobileFrameChild,
    setCampusHub,
    openAuthModal,
    logout,
    markNotificationRead,
    markAllNotificationsRead,
    pushToast,
  } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const [locationOpen, setLocationOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [listening, setListening] = useState(false);

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/explore${searchQuery.trim() ? `?q=${encodeURIComponent(searchQuery.trim())}` : ''}`);
  };

  const handleVoiceSearch = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      pushToast({
        title: 'Voice search unavailable',
        description: 'Your browser does not support Web Speech recognition. Try typing instead.',
        variant: 'info',
      });
      return;
    }
    const rec = new SpeechRec();
    rec.lang = 'en-IN';
    rec.interimResults = false;
    setListening(true);
    rec.onresult = (event) => {
      const spoken = event.results?.[0]?.[0]?.transcript || '';
      if (spoken) {
        setSearchQuery(spoken);
        navigate(`/explore?q=${encodeURIComponent(spoken)}`);
      }
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative whitespace-nowrap px-3 py-2.5 text-xs font-bold transition-colors ${
      isActive ? 'text-[#FC8019]' : 'text-[#282C3F] hover:text-[#FC8019]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E9E9EB] bg-white/95 backdrop-blur-md">
      {/* Row 1: Brand, Location, Search, Utility Actions */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Left: Logo + Location Selector */}
        <div className="flex shrink-0 items-center gap-3">
          <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Swiggy MessPass Home">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FC8019] text-white shadow-sm transition-transform hover:scale-105">
              <span className="font-display text-lg font-extrabold leading-none">M</span>
            </div>
            <div className="leading-tight whitespace-nowrap">
              <span className="font-display block text-base font-extrabold tracking-tight text-[#282C3F]">
                Swiggy <span className="text-[#FC8019]">MessPass</span>
              </span>
              <span className="hidden text-[10px] font-semibold tracking-wide text-[#686B78] uppercase sm:block">
                One Pass • Multiple Messes
              </span>
            </div>
          </Link>

          {/* Campus Location Selector */}
          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => {
                setLocationOpen((o) => !o);
                setNotifOpen(false);
              }}
              aria-expanded={locationOpen}
              className="flex max-w-[190px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#E9E9EB] bg-[#F7F7F7] px-3 py-2 text-left text-xs font-semibold text-[#282C3F] transition hover:border-[#FC8019]"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FC8019]" aria-hidden="true" />
              <span className="truncate">{state.campusHub.split('&')[0].trim()}</span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#686B78]" aria-hidden="true" />
            </button>

            {locationOpen && (
              <div className="absolute left-0 top-full z-50 mt-2 w-72 rounded-2xl border border-[#E9E9EB] bg-white p-2 shadow-xl">
                <p className="px-2.5 py-1.5 text-[11px] font-bold tracking-wide text-[#686B78] uppercase">
                  Select Campus Hub
                </p>
                {CAMPUS_HUBS.map((hub) => (
                  <button
                    key={hub}
                    type="button"
                    onClick={() => {
                      setCampusHub(hub);
                      setLocationOpen(false);
                    }}
                    className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
                      state.campusHub === hub
                        ? 'bg-[#FFF3E8] font-bold text-[#FC8019]'
                        : 'text-[#282C3F] hover:bg-[#F7F7F7]'
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FC8019]" aria-hidden="true" />
                    <span className="truncate">{hub}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Center: Search Bar (Desktop/Tablet) */}
        <form
          onSubmit={handleSearchSubmit}
          className="hidden min-w-[200px] max-w-md flex-1 items-center md:flex"
          role="search"
        >
          <div className="relative w-full">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#686B78]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for messes, dishes and cuisines"
              aria-label="Search for messes, dishes and cuisines"
              className="w-full rounded-xl border border-[#E9E9EB] bg-[#F7F7F7] py-2 pl-10 pr-9 text-xs font-medium text-[#282C3F] placeholder-[#686B78] transition focus:border-[#FC8019] focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={handleVoiceSearch}
              title="Voice search messes or dishes"
              aria-label="Voice search"
              className={`absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1 transition ${
                listening
                  ? 'animate-pulse bg-[#FC8019] text-white'
                  : 'text-[#686B78] hover:text-[#FC8019]'
              }`}
            >
              <Mic className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>

        {/* Right: Single-line Utility Controls */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Mobile App View Toggle */}
          {!isMobileFrameChild && (
            <button
              type="button"
              onClick={() => setMobilePreview(true)}
              title="Preview in Mobile App View"
              className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#FC8019]/40 bg-[#FFF3E8] px-3 py-2 text-xs font-bold text-[#FC8019] transition hover:bg-[#FC8019] hover:text-white md:inline-flex"
            >
              <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Mobile View</span>
            </button>
          )}

          {/* Notification Bell */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((o) => !o);
                setLocationOpen(false);
              }}
              aria-label={`Notifications (${unreadCount} unread)`}
              aria-expanded={notifOpen}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#E9E9EB] bg-white text-[#282C3F] transition hover:border-[#FC8019] hover:text-[#FC8019]"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FC8019] px-1 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 w-80 max-w-[90vw] rounded-2xl border border-[#E9E9EB] bg-white p-3 shadow-xl">
                <div className="flex items-center justify-between border-b border-[#E9E9EB] pb-2">
                  <span className="text-xs font-extrabold text-[#282C3F]">Notifications</span>
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="text-[11px] font-semibold text-[#FC8019] hover:underline"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="mt-2 max-h-72 space-y-2 overflow-y-auto">
                  {state.notifications.slice(0, 6).map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        markNotificationRead(n.id);
                        setNotifOpen(false);
                        if (n.link) navigate(n.link);
                      }}
                      className={`w-full rounded-xl p-2.5 text-left transition ${
                        n.read ? 'bg-white hover:bg-[#F7F7F7]' : 'bg-[#FFF3E8]/70 hover:bg-[#FFF3E8]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#282C3F]">{n.title}</span>
                        {!n.read && <span className="h-2 w-2 rounded-full bg-[#FC8019]" />}
                      </div>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#686B78]">{n.message}</p>
                      <span className="mt-1 block text-[10px] font-medium text-[#686B78]/80">
                        {n.time}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Auth / Student Pill */}
          {state.role ? (
            <div className="hidden shrink-0 items-center gap-1.5 sm:flex">
              <Link
                to="/profile"
                className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#FFF3E8] px-3 py-1.5 text-xs font-bold text-[#282C3F] transition hover:bg-[#FC8019]/20"
              >
                <User className="h-3.5 w-3.5 shrink-0 text-[#FC8019]" aria-hidden="true" />
                <span>{state.profile.name.split(' ')[0]}</span>
                <span className="whitespace-nowrap rounded-md bg-[#FC8019] px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                  {state.subscription.remainingCredits} cr
                </span>
              </Link>
              <button
                type="button"
                onClick={logout}
                title="Sign out"
                aria-label="Sign out"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E9E9EB] text-[#686B78] transition hover:border-[#E23744]/40 hover:bg-[#FEF2F2] hover:text-[#E23744]"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => openAuthModal('student')}
              className="shrink-0 whitespace-nowrap rounded-xl bg-[#FC8019] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#E56E0C]"
            >
              Login / Sign Up
            </button>
          )}

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E9E9EB] text-[#282C3F] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Compact Location + Search Bar (App-like Swiggy Header) */}
      <div className="border-t border-[#E9E9EB]/70 bg-[#F7F7F7]/80 px-4 py-2 md:hidden">
        <div className="flex items-center gap-2">
          <select
            aria-label="Select campus hub"
            value={state.campusHub}
            onChange={(e) => setCampusHub(e.target.value)}
            className="max-w-[126px] shrink-0 truncate rounded-xl border border-[#E9E9EB] bg-white px-2 py-2 text-[11px] font-bold text-[#282C3F] focus:border-[#FC8019] focus:outline-none"
          >
            {CAMPUS_HUBS.map((hub) => (
              <option key={hub} value={hub}>
                {hub.split('&')[0].split(',')[0].trim()}
              </option>
            ))}
          </select>

          <form onSubmit={handleSearchSubmit} className="relative min-w-0 flex-1" role="search">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#686B78]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search messes, dishes..."
              aria-label="Search messes or dishes"
              className="w-full rounded-xl border border-[#E9E9EB] bg-white py-2 pl-8 pr-8 text-xs font-medium text-[#282C3F] placeholder-[#686B78] focus:border-[#FC8019] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleVoiceSearch}
              aria-label="Voice search"
              className={`absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg p-1 ${
                listening ? 'animate-pulse bg-[#FC8019] text-white' : 'text-[#686B78]'
              }`}
            >
              <Mic className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* Row 2: Dedicated Desktop Navigation Strip (Never overlaps Row 1) */}
      <div className="hidden border-t border-[#E9E9EB]/80 bg-[#F7F7F7]/60 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <nav aria-label="Primary" className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {[
              { to: '/', label: 'Home', end: true },
              { to: '/explore', label: 'Explore Messes' },
              { to: '/plans', label: 'Meal Plans' },
              { to: '/subscription', label: 'My Subscription' },
              { to: '/reserve', label: 'Reserve Meal' },
              { to: '/orders', label: 'Orders & QR' },
              { to: '/wallet', label: 'Wallet' },
              { to: '/profile', label: 'Profile' },
            ].map((item) => {
              const active = item.end
                ? location.pathname === item.to
                : location.pathname.startsWith(item.to);
              return (
                <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-x-2 bottom-0 h-[2.5px] rounded-full bg-[#FC8019]"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 py-1.5">
            {backendConnected && (
              <span
                title="Synced with local Express API"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#ECFDF3] px-2.5 py-0.5 text-[11px] font-bold text-[#267E3E]"
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#267E3E]" />
                Live API
              </span>
            )}
            <Link
              to="/partner"
              className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-[#E9E9EB] bg-white px-2.5 py-1 text-[11px] font-bold text-[#686B78] transition hover:border-[#FC8019] hover:text-[#FC8019]"
            >
              <Store className="h-3 w-3" aria-hidden="true" />
              Partner Portal
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-[#E9E9EB] bg-white px-2.5 py-1 text-[11px] font-bold text-[#686B78] transition hover:border-[#FC8019] hover:text-[#FC8019]"
            >
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              Admin Console
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Expandable Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E9E9EB] bg-white px-4 py-4 md:hidden">
          <form
            onSubmit={(e) => {
              handleSearchSubmit(e);
              setMobileMenuOpen(false);
            }}
            className="mb-3"
          >
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#686B78]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for messes, dishes and cuisines"
                className="w-full rounded-xl border border-[#E9E9EB] bg-[#F7F7F7] py-2 pl-9 pr-3 text-sm focus:border-[#FC8019] focus:bg-white focus:outline-none"
              />
            </div>
          </form>

          <div className="mb-3 sm:hidden">
            <label htmlFor="mobile-hub" className="mb-1 block text-[11px] font-bold text-[#686B78] uppercase">
              Campus Location
            </label>
            <select
              id="mobile-hub"
              value={state.campusHub}
              onChange={(e) => setCampusHub(e.target.value)}
              className="w-full rounded-xl border border-[#E9E9EB] bg-[#F7F7F7] px-3 py-2 text-xs font-semibold text-[#282C3F]"
            >
              {CAMPUS_HUBS.map((hub) => (
                <option key={hub} value={hub}>
                  {hub}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
            {[
              { to: '/', label: 'Home' },
              { to: '/explore', label: 'Explore Messes' },
              { to: '/plans', label: 'Meal Plans' },
              { to: '/subscription', label: 'My Subscription' },
              { to: '/reserve', label: 'Reserve Meal' },
              { to: '/orders', label: 'Orders & QR Pass' },
              { to: '/wallet', label: 'Wallet' },
              { to: '/profile', label: 'Profile' },
              { to: '/partner', label: 'Mess Partner Portal' },
              { to: '/admin', label: 'Admin Console' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl border border-[#E9E9EB] px-3 py-2.5 text-xs font-semibold text-[#282C3F] hover:border-[#FC8019] hover:text-[#FC8019]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-[#E9E9EB] pt-3">
            {state.role ? (
              <>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#282C3F]">
                  <Wallet className="h-4 w-4 text-[#FC8019]" />
                  {state.subscription.remainingCredits} credits • ₹{state.walletBalance}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-xs font-bold text-[#E23744]"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openAuthModal('student');
                }}
                className="w-full rounded-xl bg-[#FC8019] py-2.5 text-xs font-bold text-white"
              >
                Login / Sign Up
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
