import React from 'react';
import { TrendingUp, Utensils } from 'lucide-react';
import { PARTNER_DEMAND_FORECAST } from '../../data/mockData';

export const PartnerForecastPage: React.FC = () => {
  const maxVal = Math.max(...PARTNER_DEMAND_FORECAST.map((d) => d.suggestedPrep));
  const today = PARTNER_DEMAND_FORECAST[1];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
          <p className="text-xs font-semibold text-[#686B78]">Confirmed Reservations</p>
          <p className="font-display mt-2 text-2xl font-extrabold text-[#282C3F]">
            {today.confirmed} meals
          </p>
        </div>
        <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
          <p className="text-xs font-semibold text-[#686B78]">Expected Walk-Ins</p>
          <p className="font-display mt-2 text-2xl font-extrabold text-[#FC8019]">
            +{today.expectedWalkIns} meals
          </p>
        </div>
        <div className="rounded-2xl border border-[#267E3E]/30 bg-[#ECFDF3] p-5">
          <p className="text-xs font-semibold text-[#267E3E]">Suggested Prep Quantity</p>
          <p className="font-display mt-2 text-2xl font-extrabold text-[#267E3E]">
            {today.suggestedPrep} plates
          </p>
        </div>
        <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
          <p className="text-xs font-semibold text-[#686B78]">Previous Week Demand</p>
          <p className="font-display mt-2 text-2xl font-extrabold text-[#282C3F]">
            {today.previousDemand} plates
          </p>
        </div>
      </div>

      {/* Visual Demand Chart */}
      <div className="rounded-2xl border border-[#E9E9EB] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display flex items-center gap-2 text-base font-extrabold text-[#282C3F]">
              <TrendingUp className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
              7-Day Meal Demand & Prep Forecast (Mock Analytics)
            </h2>
            <p className="text-xs text-[#686B78]">
              Confirmed MessPass bookings vs suggested kitchen prep volume (reduces food waste by ~18%).
            </p>
          </div>
          <div className="flex gap-4 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-[#FC8019]" /> Confirmed
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-[#282C3F]" /> Suggested Prep
            </span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-7 items-end gap-3 sm:gap-5">
          {PARTNER_DEMAND_FORECAST.map((point) => {
            const confH = Math.round((point.confirmed / maxVal) * 180);
            const prepH = Math.round((point.suggestedPrep / maxVal) * 180);
            return (
              <div key={point.day} className="flex flex-col items-center">
                <div className="flex h-48 items-end gap-1.5">
                  <div
                    title={`Confirmed: ${point.confirmed}`}
                    style={{ height: `${confH}px` }}
                    className="w-4 rounded-t-md bg-[#FC8019] transition-all sm:w-6"
                  />
                  <div
                    title={`Suggested Prep: ${point.suggestedPrep}`}
                    style={{ height: `${prepH}px` }}
                    className="w-4 rounded-t-md bg-[#282C3F] transition-all sm:w-6"
                  />
                </div>
                <span className="mt-2.5 text-xs font-extrabold text-[#282C3F]">{point.day}</span>
                <span className="text-[10px] text-[#686B78]">{point.suggestedPrep} prep</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Meal-Wise Breakdown */}
      <div className="rounded-2xl border border-[#E9E9EB] bg-white p-6">
        <h3 className="font-display flex items-center gap-2 text-sm font-extrabold text-[#282C3F]">
          <Utensils className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
          Meal-Wise Demand Split
        </h3>
        <div className="mt-4 space-y-3 text-xs">
          {[
            { slot: 'Lunch (12:00 PM – 2:45 PM)', share: 44, count: 44 },
            { slot: 'Dinner (7:30 PM – 10:15 PM)', share: 38, count: 38 },
            { slot: 'Breakfast (7:30 AM – 9:45 AM)', share: 13, count: 13 },
            { slot: 'Evening Snacks (4:45 PM – 6:30 PM)', share: 5, count: 5 },
          ].map((row) => (
            <div key={row.slot}>
              <div className="flex justify-between font-semibold text-[#282C3F]">
                <span>{row.slot}</span>
                <span>{row.share}% share</span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#F7F7F7]">
                <div className="h-full rounded-full bg-[#FC8019]" style={{ width: `${row.share}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
