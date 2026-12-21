import React, { useEffect, useRef, useState } from 'react';
import { X, GraduationCap, Store, ShieldCheck, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { UserRole } from '../types';

export const AuthModal: React.FC = () => {
  const { authModalOpen, authModalInitialTab, closeAuthModal, loginAsRole } = useApp();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [tabOverride, setTabOverride] = useState<Exclude<UserRole, null> | null>(null);
  const tab = tabOverride ?? authModalInitialTab;
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('Aarav Sharma');
  const [email, setEmail] = useState('aarav.sharma@mitwpu.edu.in');
  const [password, setPassword] = useState('MessPass@2026');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (authModalOpen && !dialog.open) {
      dialog.showModal();
    } else if (!authModalOpen && dialog.open) {
      dialog.close();
    }
  }, [authModalOpen]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    ) {
      closeAuthModal();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsRole(tab, tab === 'student' && mode === 'signup' ? name : undefined);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={() => {
        setTabOverride(null);
        closeAuthModal();
      }}
      onClick={handleBackdropClick}
      aria-labelledby="auth-dialog-title"
      className="w-full max-w-md rounded-2xl shadow-2xl"
    >
      <div className="rounded-2xl bg-white p-6 text-[#282C3F]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF3E8] px-2.5 py-0.5 text-[11px] font-bold text-[#FC8019]">
              <Info className="h-3 w-3" aria-hidden="true" />
              Simulated Demo Auth
            </span>
            <h1 id="auth-dialog-title" className="mt-2 text-xl font-extrabold">
              {mode === 'login' ? 'Sign in to Swiggy MessPass' : 'Create Student MessPass'}
            </h1>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="Close sign in modal"
            className="rounded-lg p-1.5 text-[#686B78] hover:bg-[#F7F7F7] hover:text-[#282C3F]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Role Selector Tabs */}
        <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl bg-[#F7F7F7] p-1">
          {[
            { id: 'student' as const, label: 'Student', icon: GraduationCap },
            { id: 'partner' as const, label: 'Mess Owner', icon: Store },
            { id: 'admin' as const, label: 'Admin', icon: ShieldCheck },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTabOverride(item.id)}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-white text-[#FC8019] shadow-xs'
                    : 'text-[#686B78] hover:text-[#282C3F]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {tab === 'student' && mode === 'signup' && (
            <div>
              <label htmlFor="auth-name" className="block text-xs font-semibold text-[#282C3F]">
                Full Name
              </label>
              <input
                id="auth-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E9E9EB] px-3.5 py-2.5 text-sm focus:border-[#FC8019] focus:outline-none"
                placeholder="e.g., Aarav Sharma"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-xs font-semibold text-[#282C3F]">
              {tab === 'student' ? 'College Email' : tab === 'partner' ? 'Partner ID / Email' : 'Admin Email'}
            </label>
            <input
              id="auth-email"
              type="email"
              required
              autoComplete="email"
              value={
                tab === 'student'
                  ? email
                  : tab === 'partner'
                    ? 'owner@annapurnamess.demo'
                    : 'ops@messpass.demo'
              }
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#E9E9EB] px-3.5 py-2.5 text-sm focus:border-[#FC8019] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="auth-pass" className="block text-xs font-semibold text-[#282C3F]">
              Password
            </label>
            <input
              id="auth-pass"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#E9E9EB] px-3.5 py-2.5 text-sm focus:border-[#FC8019] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#FC8019] py-3 text-sm font-bold text-white transition hover:bg-[#E56E0C]"
          >
            {tab === 'student'
              ? mode === 'login'
                ? 'Continue as Student (Demo)'
                : 'Create Demo Student Pass'
              : tab === 'partner'
                ? 'Enter Mess Partner Console'
                : 'Enter Admin Console'}
          </button>
        </form>

        {tab === 'student' && (
          <p className="mt-4 text-center text-xs text-[#686B78]">
            {mode === 'login' ? 'New to MessPass?' : 'Already have a demo pass?'}{' '}
            <button
              type="button"
              onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
              className="font-bold text-[#FC8019] hover:underline"
            >
              {mode === 'login' ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        )}
      </div>
    </dialog>
  );
};
