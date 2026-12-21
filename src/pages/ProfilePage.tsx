import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Heart, RotateCcw, Save, Settings, ShieldCheck, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { AdminComplaint, CuisineType, DietaryPreference } from '../types';

const CUISINE_CHOICES: CuisineType[] = [
  'North Indian',
  'South Indian',
  'Maharashtrian',
  'Punjabi',
  'Gujarati',
  'Healthy Meals',
  'Hyderabadi',
];

export const ProfilePage: React.FC = () => {
  const { state, updateProfile, toggleFavoriteMess, submitComplaint, resetDemoData } = useApp();
  const [form, setForm] = useState(state.profile);

  const [issueMess, setIssueMess] = useState(state.messes[0]?.name ?? '');
  const [issueCat, setIssueCat] = useState<AdminComplaint['category']>('Food Quality');
  const [issueDesc, setIssueDesc] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(form);
  };

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!issueDesc.trim()) return;
    await submitComplaint({
      messName: issueMess,
      category: issueCat,
      severity: 'Medium',
      description: issueDesc.trim(),
    });
    setIssueDesc('');
  };

  const toggleCuisine = (c: CuisineType) => {
    setForm((prev) => ({
      ...prev,
      preferredCuisines: prev.preferredCuisines.includes(c)
        ? prev.preferredCuisines.filter((x) => x !== c)
        : [...prev.preferredCuisines, c],
    }));
  };

  const favoriteMesses = state.messes.filter((m) =>
    state.profile.favoriteMessIds.includes(m.id)
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E9E9EB] pb-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FC8019] text-white shadow-sm">
            <User className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#282C3F]">
              {state.profile.name}
            </h1>
            <p className="text-xs text-[#686B78]">
              {state.profile.college} • {state.profile.email}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E9EB] bg-white px-4 py-2 text-xs font-bold text-[#686B78] hover:border-[#E23744] hover:text-[#E23744]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset Server Demo DB
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Editable Student Details */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-[#E9E9EB] bg-white p-6 lg:col-span-7"
        >
          <div className="flex items-center gap-2 border-b border-[#E9E9EB] pb-3">
            <Settings className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
            <h2 className="font-display text-base font-extrabold text-[#282C3F]">
              Student Profile & Food Preferences
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prof-name" className="block text-xs font-semibold text-[#282C3F]">
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E9E9EB] px-3.5 py-2.5 text-sm focus:border-[#FC8019] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-phone" className="block text-xs font-semibold text-[#282C3F]">
                Phone Number
              </label>
              <input
                id="prof-phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#E9E9EB] px-3.5 py-2.5 text-sm focus:border-[#FC8019] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="prof-college" className="block text-xs font-semibold text-[#282C3F]">
              College / University
            </label>
            <input
              id="prof-college"
              type="text"
              required
              value={form.college}
              onChange={(e) => setForm({ ...form, college: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#E9E9EB] px-3.5 py-2.5 text-sm focus:border-[#FC8019] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="prof-hostel" className="block text-xs font-semibold text-[#282C3F]">
              Hostel / PG Address
            </label>
            <textarea
              id="prof-hostel"
              rows={2}
              required
              value={form.hostelAddress}
              onChange={(e) => setForm({ ...form, hostelAddress: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#E9E9EB] px-3.5 py-2.5 text-sm focus:border-[#FC8019] focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prof-diet" className="block text-xs font-semibold text-[#282C3F]">
                Dietary Preference
              </label>
              <select
                id="prof-diet"
                value={form.dietaryPreference}
                onChange={(e) =>
                  setForm({ ...form, dietaryPreference: e.target.value as DietaryPreference })
                }
                className="mt-1 w-full rounded-xl border border-[#E9E9EB] bg-white px-3.5 py-2.5 text-sm focus:border-[#FC8019] focus:outline-none"
              >
                <option value="all">Veg & Non-Veg</option>
                <option value="veg-egg">Veg + Egg</option>
                <option value="pure-veg">Pure Veg Only</option>
              </select>
            </div>
            <div>
              <label htmlFor="prof-spice" className="block text-xs font-semibold text-[#282C3F]">
                Spice Preference
              </label>
              <select
                id="prof-spice"
                value={form.spiceLevel}
                onChange={(e) =>
                  setForm({ ...form, spiceLevel: e.target.value as typeof form.spiceLevel })
                }
                className="mt-1 w-full rounded-xl border border-[#E9E9EB] bg-white px-3.5 py-2.5 text-sm focus:border-[#FC8019] focus:outline-none"
              >
                <option value="Mild">Mild</option>
                <option value="Medium">Medium</option>
                <option value="Spicy">Spicy</option>
              </select>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#282C3F]">Favorite Cuisines (for Smart Recommendations)</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {CUISINE_CHOICES.map((c) => {
                const active = form.preferredCuisines.includes(c);
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleCuisine(c)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      active
                        ? 'bg-[#FC8019] text-white'
                        : 'border border-[#E9E9EB] bg-[#F7F7F7] text-[#686B78]'
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 border-t border-[#E9E9EB] pt-4 text-xs">
            <label className="flex items-center gap-2 font-medium text-[#282C3F]">
              <input
                type="checkbox"
                checked={form.notificationsEnabled}
                onChange={(e) => setForm({ ...form, notificationsEnabled: e.target.checked })}
                className="accent-[#FC8019]"
              />
              Meal cutoff & reservation reminders (in-app)
            </label>
            <label className="flex items-center gap-2 font-medium text-[#282C3F]">
              <input
                type="checkbox"
                checked={form.emailAlertsEnabled}
                onChange={(e) => setForm({ ...form, emailAlertsEnabled: e.target.checked })}
                className="accent-[#FC8019]"
              />
              Weekly credit summary & menu updates
            </label>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FC8019] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#E56E0C]"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            Save Profile Changes
          </button>
        </form>

        {/* Right Column: Favorite Messes, Support Ticket & Subscription History */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
            <h2 className="font-display text-base font-extrabold text-[#282C3F]">
              Favorite Messes ({favoriteMesses.length})
            </h2>
            <div className="mt-3 space-y-3">
              {favoriteMesses.length === 0 ? (
                <p className="text-xs text-[#686B78]">
                  Tap the heart icon on any mess to pin it here.
                </p>
              ) : (
                favoriteMesses.map((mess) => (
                  <div
                    key={mess.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#E9E9EB] p-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={mess.image}
                        alt={mess.name}
                        className="h-12 w-12 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <Link
                          to={`/mess/${mess.id}`}
                          className="block truncate text-xs font-bold text-[#282C3F] hover:text-[#FC8019]"
                        >
                          {mess.name}
                        </Link>
                        <p className="text-[11px] text-[#686B78]">
                          ★ {mess.rating} • {mess.distanceKm} km
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleFavoriteMess(mess.id)}
                      aria-label={`Remove ${mess.name} from favorites`}
                      className="rounded-lg p-1.5 text-[#E23744] hover:bg-[#FEF2F2]"
                    >
                      <Heart className="h-4 w-4 fill-[#E23744]" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Report Quality / Support Ticket */}
          <form
            onSubmit={handleSubmitTicket}
            className="space-y-3 rounded-2xl border border-[#E9E9EB] bg-white p-5"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
              <h2 className="font-display text-base font-extrabold text-[#282C3F]">
                Report Food Quality / Issue
              </h2>
            </div>
            <p className="text-xs text-[#686B78]">
              Tickets go straight to the Admin Quality & Disputes Console.
            </p>
            <select
              aria-label="Select mess for support ticket"
              value={issueMess}
              onChange={(e) => setIssueMess(e.target.value)}
              className="w-full rounded-xl border border-[#E9E9EB] bg-white px-3 py-2 text-xs font-semibold"
            >
              {state.messes.map((m) => (
                <option key={m.id} value={m.name}>
                  {m.name}
                </option>
              ))}
            </select>
            <select
              aria-label="Issue category"
              value={issueCat}
              onChange={(e) => setIssueCat(e.target.value as AdminComplaint['category'])}
              className="w-full rounded-xl border border-[#E9E9EB] bg-white px-3 py-2 text-xs font-semibold"
            >
              <option value="Food Quality">Food Quality</option>
              <option value="Hygiene">Hygiene</option>
              <option value="Portion Size">Portion Size</option>
              <option value="QR / Billing">QR / Billing</option>
            </select>
            <textarea
              rows={2}
              required
              value={issueDesc}
              onChange={(e) => setIssueDesc(e.target.value)}
              placeholder="Describe the issue..."
              className="w-full rounded-xl border border-[#E9E9EB] px-3 py-2 text-xs focus:border-[#FC8019] focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#282C3F] py-2.5 text-xs font-bold text-white hover:bg-[#FC8019]"
            >
              Submit Support Ticket
            </button>
          </form>

          <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
            <h2 className="font-display text-base font-extrabold text-[#282C3F]">
              Subscription History
            </h2>
            <div className="mt-3 space-y-2.5">
              {state.profile.subscriptionHistory.map((sub) => (
                <div
                  key={sub.id}
                  className="flex items-center justify-between rounded-xl bg-[#F7F7F7] p-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-[#282C3F]">{sub.planName}</p>
                    <p className="text-[11px] text-[#686B78]">
                      {sub.id} • {sub.period}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-[#282C3F]">₹{sub.amount}</p>
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        sub.status === 'Active'
                          ? 'bg-[#ECFDF3] text-[#267E3E]'
                          : 'bg-[#E9E9EB] text-[#686B78]'
                      }`}
                    >
                      {sub.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E9E9EB] bg-[#F7F7F7] p-4 text-xs text-[#686B78]">
            <div className="flex items-center gap-1.5 font-bold text-[#282C3F]">
              <ShieldCheck className="h-4 w-4 text-[#267E3E]" aria-hidden="true" />
              Persistent Local Backend Connected
            </div>
            <p className="mt-1 leading-relaxed">
              Changes sync with the local Express API server (`server/db.json`) so reservations,
              wallet transactions, payment methods, and partner updates persist across refreshes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
