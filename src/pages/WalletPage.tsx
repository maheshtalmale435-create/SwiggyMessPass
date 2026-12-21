import React, { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  Gift,
  Plus,
  RefreshCw,
  Smartphone,
  Trash2,
  Wallet,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatDateShort } from '../utils/format';

export const WalletPage: React.FC = () => {
  const {
    state,
    openCheckout,
    addPaymentMethod,
    setDefaultPaymentMethod,
    removePaymentMethod,
  } = useApp();
  const [filterType, setFilterType] = useState<string>('all');
  const [customTopup, setCustomTopup] = useState<number>(300);

  const [addingMethod, setAddingMethod] = useState(false);
  const [newType, setNewType] = useState<'upi' | 'card'>('upi');
  const [newLabel, setNewLabel] = useState('');
  const [newDetail, setNewDetail] = useState('');
  const [newExpiry, setNewExpiry] = useState('');

  const skippedCreditsSaved = state.transactions
    .filter((t) => t.type === 'skip-credit')
    .reduce((sum, t) => sum + t.creditsDelta, 0);

  const totalRefunds = state.transactions
    .filter((t) => t.type === 'refund' || t.type === 'reward')
    .reduce((sum, t) => sum + t.amountInr, 0);

  const filteredTx = state.transactions.filter(
    (t) => filterType === 'all' || t.type === filterType
  );

  const handleSavePaymentMethod = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim() || !newDetail.trim()) return;
    await addPaymentMethod({
      type: newType,
      label: newLabel.trim(),
      detail:
        newType === 'card'
          ? `•••• •••• •••• ${newDetail.replace(/\D/g, '').slice(-4) || '1234'}`
          : newDetail.trim(),
      expiry: newType === 'card' ? newExpiry.trim() || '12/29' : undefined,
    });
    setNewLabel('');
    setNewDetail('');
    setNewExpiry('');
    setAddingMethod(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#282C3F] sm:text-3xl">
            Wallet & Payment Methods
          </h1>
          <p className="mt-1 text-sm text-[#686B78]">
            Manage saved UPI/cards, top up balance via checkout, and audit meal credit transactions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center overflow-hidden rounded-xl border border-[#E9E9EB] bg-white">
            <span className="px-3 text-xs font-bold text-[#686B78]">₹</span>
            <input
              type="number"
              min={50}
              max={5000}
              step={50}
              value={customTopup}
              onChange={(e) => setCustomTopup(Math.max(50, Number(e.target.value)))}
              aria-label="Wallet top-up amount"
              className="w-20 py-2 text-xs font-bold text-[#282C3F] focus:outline-none"
            />
            <button
              type="button"
              onClick={() =>
                openCheckout({
                  kind: 'topup',
                  amount: customTopup,
                  title: `Add ₹${customTopup} to Wallet`,
                  subtitle: 'Instant UPI, Card, or NetBanking top-up (Demo)',
                })
              }
              className="inline-flex items-center gap-1 bg-[#FC8019] px-3.5 py-2.5 text-xs font-bold text-white hover:bg-[#E56E0C]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Money
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl bg-[#282C3F] p-5 text-white shadow-sm">
          <div className="flex items-center justify-between text-xs text-white/75">
            <span>Wallet Cash Balance</span>
            <Wallet className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
          </div>
          <p className="font-display mt-2 text-3xl font-extrabold">₹{state.walletBalance}</p>
          <p className="mt-1 text-[11px] text-white/70">Usable on pass checkout & swap upgrades</p>
        </div>

        <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#686B78]">
            <span>Active Meal Credits</span>
            <CreditCard className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
          </div>
          <p className="font-display mt-2 text-3xl font-extrabold text-[#FC8019]">
            {state.subscription.remainingCredits}
          </p>
          <p className="mt-1 text-xs text-[#686B78]">{state.subscription.planName}</p>
        </div>

        <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#686B78]">
            <span>Skipped Credits Saved</span>
            <RefreshCw className="h-4 w-4 text-[#267E3E]" aria-hidden="true" />
          </div>
          <p className="font-display mt-2 text-3xl font-extrabold text-[#267E3E]">
            +{skippedCreditsSaved}
          </p>
          <p className="mt-1 text-xs text-[#686B78]">Retained before booking cutoff</p>
        </div>

        <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#686B78]">
            <span>Refunds & Rewards</span>
            <Gift className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
          </div>
          <p className="font-display mt-2 text-3xl font-extrabold text-[#282C3F]">₹{totalRefunds}</p>
          <p className="mt-1 text-xs text-[#686B78]">Demand rewards & auto-refunds</p>
        </div>
      </div>

      {/* Saved Payment Methods */}
      <section className="mt-8 rounded-2xl border border-[#E9E9EB] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9E9EB] pb-3">
          <div>
            <h2 className="font-display text-base font-extrabold text-[#282C3F]">
              Saved Payment Methods ({state.savedPaymentMethods.length})
            </h2>
            <p className="text-xs text-[#686B78]">
              Used for 1-tap pass renewals and wallet top-ups (Demo simulation).
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAddingMethod((v) => !v)}
            className="rounded-xl border border-[#FC8019] px-3.5 py-2 text-xs font-bold text-[#FC8019] hover:bg-[#FFF3E8]"
          >
            {addingMethod ? 'Cancel' : '+ Add UPI / Card'}
          </button>
        </div>

        {addingMethod && (
          <form
            onSubmit={handleSavePaymentMethod}
            className="mt-4 grid gap-3 rounded-2xl bg-[#F7F7F7] p-4 sm:grid-cols-4"
          >
            <select
              aria-label="Payment method type"
              value={newType}
              onChange={(e) => setNewType(e.target.value as 'upi' | 'card')}
              className="rounded-xl border border-[#E9E9EB] bg-white px-3 py-2 text-xs font-bold"
            >
              <option value="upi">UPI ID</option>
              <option value="card">Debit / Credit Card</option>
            </select>
            <input
              type="text"
              required
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder={newType === 'upi' ? 'Label (e.g., PhonePe)' : 'Bank (e.g., SBI Visa)'}
              className="rounded-xl border border-[#E9E9EB] bg-white px-3 py-2 text-xs"
            />
            <input
              type="text"
              required
              value={newDetail}
              onChange={(e) => setNewDetail(e.target.value)}
              placeholder={newType === 'upi' ? 'name@ybl' : 'Last 4 or 16 digits'}
              className="rounded-xl border border-[#E9E9EB] bg-white px-3 py-2 text-xs"
            />
            {newType === 'card' && (
              <input
                type="text"
                value={newExpiry}
                onChange={(e) => setNewExpiry(e.target.value)}
                placeholder="MM/YY"
                className="rounded-xl border border-[#E9E9EB] bg-white px-3 py-2 text-xs"
              />
            )}
            <button
              type="submit"
              className="rounded-xl bg-[#FC8019] px-4 py-2 text-xs font-bold text-white sm:col-span-4 sm:justify-self-end"
            >
              Save Method
            </button>
          </form>
        )}

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {state.savedPaymentMethods.map((pm) => (
            <div
              key={pm.id}
              className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 ${
                pm.isDefault ? 'border-[#FC8019] bg-[#FFF3E8]/40' : 'border-[#E9E9EB]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F7F7] text-[#282C3F]">
                  {pm.type === 'upi' ? (
                    <Smartphone className="h-5 w-5 text-[#FC8019]" />
                  ) : (
                    <CreditCard className="h-5 w-5 text-[#282C3F]" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-extrabold text-[#282C3F]">{pm.label}</p>
                    {pm.isDefault && (
                      <span className="rounded bg-[#FC8019] px-1.5 py-0.5 text-[10px] font-bold text-white">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#686B78]">
                    {pm.detail} {pm.expiry ? `• Exp ${pm.expiry}` : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {!pm.isDefault && (
                  <button
                    type="button"
                    onClick={() => setDefaultPaymentMethod(pm.id)}
                    className="text-[11px] font-bold text-[#FC8019] hover:underline"
                  >
                    Set Default
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => removePaymentMethod(pm.id)}
                  aria-label={`Remove ${pm.label}`}
                  className="rounded-lg p-1.5 text-[#686B78] hover:bg-[#FEF2F2] hover:text-[#E23744]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filter Pills */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-lg font-extrabold text-[#282C3F]">Transaction History</h2>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'All' },
            { id: 'subscription', label: 'Subscriptions' },
            { id: 'topup', label: 'Top-Ups' },
            { id: 'skip-credit', label: 'Skipped Credits' },
            { id: 'refund', label: 'Refunds' },
            { id: 'reward', label: 'Rewards' },
            { id: 'swap-diff', label: 'Swap Diff' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterType(tab.id)}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                filterType === tab.id
                  ? 'bg-[#FC8019] text-white'
                  : 'border border-[#E9E9EB] bg-white text-[#686B78]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions */}
      <div className="mt-4 space-y-3">
        {filteredTx.map((tx) => {
          const isPositiveMoney = tx.amountInr > 0;
          return (
            <div
              key={tx.id}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E9E9EB] bg-white p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    tx.creditsDelta > 0 || isPositiveMoney
                      ? 'bg-[#ECFDF3] text-[#267E3E]'
                      : 'bg-[#FFF3E8] text-[#FC8019]'
                  }`}
                >
                  {tx.creditsDelta > 0 || isPositiveMoney ? (
                    <ArrowDownLeft className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#282C3F]">{tx.title}</p>
                  <p className="text-xs text-[#686B78]">{tx.description}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-[#686B78]">
                    <span>{formatDateShort(tx.date)}</span>
                    {tx.paymentMethod && <span>• {tx.paymentMethod}</span>}
                    {tx.receiptId && (
                      <span className="rounded bg-[#F7F7F7] px-1.5 py-0.5 font-mono text-[10px]">
                        {tx.receiptId}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-center">
                {tx.creditsDelta !== 0 && (
                  <span className="rounded-full bg-[#FFF3E8] px-2.5 py-1 text-xs font-extrabold text-[#FC8019]">
                    +{tx.creditsDelta} Credit{tx.creditsDelta > 1 ? 's' : ''}
                  </span>
                )}
                {tx.amountInr !== 0 && (
                  <span
                    className={`text-sm font-extrabold ${
                      tx.amountInr > 0 ? 'text-[#267E3E]' : 'text-[#282C3F]'
                    }`}
                  >
                    {tx.amountInr > 0 ? `+₹${tx.amountInr}` : `-₹${Math.abs(tx.amountInr)}`}
                  </span>
                )}
                <span className="rounded-full border border-[#E9E9EB] bg-[#F7F7F7] px-2.5 py-0.5 text-[11px] font-semibold text-[#686B78] capitalize">
                  {tx.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
