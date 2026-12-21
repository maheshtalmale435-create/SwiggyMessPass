import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, CalendarCheck, ChefHat, IndianRupee, QrCode, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/StatusBadge';
import { formatSlotLabel } from '../../utils/format';

export const PartnerOverviewPage: React.FC = () => {
  const { state } = useApp();
  const mess = state.messes.find((m) => m.id === state.partnerMessId) ?? state.messes[0];

  const messReservations = state.reservations.filter((r) => r.messId === mess.id);
  const redeemedCount = messReservations.filter((r) => r.status === 'redeemed').length;

  const totalReservedToday =
    mess.slots.breakfast.reserved +
    mess.slots.lunch.reserved +
    mess.slots.snacks.reserved +
    mess.slots.dinner.reserved;
  const totalCapToday =
    mess.slots.breakfast.capacity +
    mess.slots.lunch.capacity +
    mess.slots.snacks.capacity +
    mess.slots.dinner.capacity;
  const availableCap = Math.max(0, totalCapToday - totalReservedToday);
  const estRevenue = totalReservedToday * mess.pricePerMeal;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
        <div className="rounded-2xl border border-[#E9E9EB] bg-white p-3.5 sm:p-5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#686B78] sm:text-xs">
            <span>Today’s Bookings</span>
            <CalendarCheck className="h-4 w-4 shrink-0 text-[#FC8019]" aria-hidden="true" />
          </div>
          <p className="font-display mt-1.5 text-2xl font-extrabold text-[#282C3F] sm:mt-2 sm:text-3xl">
            {totalReservedToday}
          </p>
          <p className="mt-0.5 text-[10px] text-[#686B78] sm:text-xs">All active slots</p>
        </div>

        <div className="rounded-2xl border border-[#E9E9EB] bg-white p-3.5 sm:p-5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#686B78] sm:text-xs">
            <span>Est. Revenue</span>
            <IndianRupee className="h-4 w-4 shrink-0 text-[#267E3E]" aria-hidden="true" />
          </div>
          <p className="font-display mt-1.5 text-2xl font-extrabold text-[#267E3E] sm:mt-2 sm:text-3xl">
            ₹{estRevenue.toLocaleString('en-IN')}
          </p>
          <p className="mt-0.5 text-[10px] text-[#686B78] sm:text-xs">
            {redeemedCount} QR verified
          </p>
        </div>

        <div className="col-span-2 rounded-2xl border border-[#E9E9EB] bg-white p-3.5 sm:p-5 xl:col-span-1">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#686B78] sm:text-xs">
            <span>Lunch vs Dinner Bookings</span>
            <Users className="h-4 w-4 shrink-0 text-[#FC8019]" aria-hidden="true" />
          </div>
          <p className="font-display mt-1.5 text-base font-extrabold text-[#282C3F] sm:mt-2 sm:text-xl">
            {mess.slots.lunch.reserved}/{mess.slots.lunch.capacity} Lunch •{' '}
            {mess.slots.dinner.reserved}/{mess.slots.dinner.capacity} Dinner
          </p>
          <p className="mt-0.5 text-[11px] font-semibold text-[#267E3E]">
            {availableCap} total seats remaining today
          </p>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Link
          to="/partner/menu"
          className="flex items-center gap-3 rounded-2xl border border-[#E9E9EB] bg-white p-4 transition hover:border-[#FC8019]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#FC8019]">
            <ChefHat className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#282C3F]">Update Daily Menu</p>
            <p className="text-xs text-[#686B78]">Add dishes, prices & availability</p>
          </div>
        </Link>

        <Link
          to="/partner/reservations"
          className="flex items-center gap-3 rounded-2xl border border-[#E9E9EB] bg-white p-4 transition hover:border-[#FC8019]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF3] text-[#267E3E]">
            <QrCode className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#282C3F]">Verify Student QR</p>
            <p className="text-xs text-[#686B78]">Check live arrivals & bookings</p>
          </div>
        </Link>

        <Link
          to="/partner/forecast"
          className="flex items-center gap-3 rounded-2xl border border-[#E9E9EB] bg-white p-4 transition hover:border-[#FC8019]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
            <BarChart3 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#282C3F]">View Prep Forecast</p>
            <p className="text-xs text-[#686B78]">Suggested cooking quantities</p>
          </div>
        </Link>
      </div>

      {/* Live Student Bookings Preview */}
      <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
        <div className="flex items-center justify-between border-b border-[#E9E9EB] pb-3">
          <h2 className="font-display text-base font-extrabold text-[#282C3F]">
            Recent Student Reservations at {mess.name}
          </h2>
          <Link to="/partner/reservations" className="text-xs font-bold text-[#FC8019] hover:underline">
            Manage all →
          </Link>
        </div>

        <div className="mt-4 space-y-2.5">
          {messReservations.length === 0 ? (
            <p className="text-xs text-[#686B78]">
              No sample bookings for this kitchen yet. Reserve a meal in the student view to test live sync!
            </p>
          ) : (
            messReservations.map((res) => (
              <div
                key={res.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F7F7F7] px-4 py-3 text-xs"
              >
                <div>
                  <p className="font-bold text-[#282C3F]">
                    {res.studentName} • {formatSlotLabel(res.slot)}
                  </p>
                  <p className="text-[#686B78]">
                    {res.dishTitle} • Token {res.qrToken}
                  </p>
                </div>
                <StatusBadge status={res.status} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
