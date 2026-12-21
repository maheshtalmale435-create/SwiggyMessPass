import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  BadgeCheck,
  CreditCard,
  IndianRupee,
  QrCode,
  Store,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminOverviewPage: React.FC = () => {
  const { state } = useApp();

  const totalStudents = 1284;
  const activeSubs = 946;
  const pendingVerifications = state.pendingMerchants.filter((m) => m.status === 'pending').length;
  const openComplaints = state.complaints.filter((c) => c.status !== 'resolved').length;
  const pendingRefunds = state.refundRequests.filter((r) => r.status === 'pending').length;
  const redeemedMeals = state.reservations.filter((r) => r.status === 'redeemed').length + 412;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        <motion.div
          whileHover={{ y: -3 }}
          className="rounded-2xl border border-[#E9E9EB] bg-white p-5 shadow-2xs transition hover:border-[#FC8019]/40"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-[#686B78]">
            <span>Total Students & Active Passes</span>
            <Users className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
          </div>
          <p className="font-display mt-2 text-3xl font-extrabold text-[#282C3F]">
            {totalStudents.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 text-xs font-semibold text-[#267E3E]">
            {activeSubs} active subscriptions (73.6% active)
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -3 }}
          className="rounded-2xl border border-[#E9E9EB] bg-white p-5 shadow-2xs transition hover:border-[#FC8019]/40"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-[#686B78]">
            <span>Registered Messes</span>
            <Store className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
          </div>
          <p className="font-display mt-2 text-3xl font-extrabold text-[#282C3F]">
            {state.messes.length}
          </p>
          <p className="mt-1 text-xs text-[#686B78]">
            {pendingVerifications} awaiting FSSAI & hygiene approval
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -3 }}
          className="rounded-2xl border border-[#E9E9EB] bg-white p-5 shadow-2xs transition hover:border-[#FC8019]/40"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-[#686B78]">
            <span>Monthly GMV Overview (Demo)</span>
            <IndianRupee className="h-4 w-4 text-[#267E3E]" aria-hidden="true" />
          </div>
          <p className="font-display mt-2 text-3xl font-extrabold text-[#267E3E]">₹24.8L</p>
          <p className="mt-1 text-xs text-[#686B78]">Simulated campus subscription volume</p>
        </motion.div>

        <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#686B78]">
            <span>Reservations & QR Redemptions</span>
            <QrCode className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
          </div>
          <p className="font-display mt-2 text-2xl font-extrabold text-[#282C3F]">
            {state.reservations.length + 460} booked • {redeemedMeals} redeemed
          </p>
          <p className="mt-1 text-xs text-[#686B78]">91% redemption completion rate</p>
        </div>

        <Link
          to="/admin/verification"
          className="rounded-2xl border border-[#FC8019]/40 bg-[#FFF3E8]/50 p-5 transition hover:border-[#FC8019]"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-[#282C3F]">
            <span>Pending Merchant Verification</span>
            <BadgeCheck className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
          </div>
          <p className="font-display mt-2 text-3xl font-extrabold text-[#FC8019]">
            {pendingVerifications}
          </p>
          <p className="mt-1 text-xs font-bold text-[#FC8019]">Review applications →</p>
        </Link>

        <Link
          to="/admin/disputes"
          className="rounded-2xl border border-[#E9E9EB] bg-white p-5 transition hover:border-[#FC8019]"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-[#686B78]">
            <span>Complaints & Refund Queue</span>
            <AlertTriangle className="h-4 w-4 text-[#E23744]" aria-hidden="true" />
          </div>
          <p className="font-display mt-2 text-2xl font-extrabold text-[#282C3F]">
            {openComplaints} complaints • {pendingRefunds} refunds
          </p>
          <p className="mt-1 text-xs font-bold text-[#FC8019]">Open dispute desk →</p>
        </Link>
      </div>

      {/* Platform Analytics Bars */}
      <div className="rounded-2xl border border-[#E9E9EB] bg-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display flex items-center gap-2 text-base font-extrabold text-[#282C3F]">
              <CreditCard className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
              Subscription Mix & Kitchen Utilization
            </h2>
            <p className="text-xs text-[#686B78]">Demo distribution across active student passes</p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="space-y-3 rounded-2xl bg-[#F7F7F7] p-4 text-xs">
            <p className="font-extrabold text-[#282C3F]">Plan Share</p>
            {[
              { name: 'Monthly Pass (52 credits)', pct: 64 },
              { name: 'Weekly Pass (12 credits)', pct: 22 },
              { name: 'Custom Pass Builder', pct: 14 },
            ].map((p) => (
              <div key={p.name}>
                <div className="flex justify-between font-semibold">
                  <span>{p.name}</span>
                  <span>{p.pct}%</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-white">
                  <div className="h-full rounded-full bg-[#FC8019]" style={{ width: `${p.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3 rounded-2xl bg-[#F7F7F7] p-4 text-xs">
            <p className="font-extrabold text-[#282C3F]">Kitchen Hygiene Compliance</p>
            {state.messes.slice(0, 4).map((m) => (
              <div key={m.id}>
                <div className="flex justify-between font-semibold">
                  <span className="truncate">{m.name}</span>
                  <span className="text-[#267E3E]">{m.hygieneScore}%</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-white">
                  <div
                    className="h-full rounded-full bg-[#267E3E]"
                    style={{ width: `${m.hygieneScore}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
