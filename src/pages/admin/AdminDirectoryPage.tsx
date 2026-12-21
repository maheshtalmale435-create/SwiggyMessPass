import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/StatusBadge';
import { formatDateShort, formatSlotLabel } from '../../utils/format';

const DEMO_STUDENTS = [
  { id: 'stu-aarav', name: 'Aarav Sharma', college: 'MIT-WPU Pune', plan: 'Monthly Pass', credits: 34, status: 'Active' },
  { id: 'stu-riya', name: 'Riya Kulkarni', college: 'MIT-WPU Pune', plan: 'Monthly Pass', credits: 28, status: 'Active' },
  { id: 'stu-kabir', name: 'Kabir Mehta', college: 'COEP Hostel', plan: 'Weekly Pass', credits: 7, status: 'Active' },
  { id: 'stu-sneha', name: 'Sneha Nair', college: 'Symbiosis PG', plan: 'Custom Pass', credits: 16, status: 'Active' },
];

export const AdminDirectoryPage: React.FC = () => {
  const { state } = useApp();
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const messes = state.messes.filter(
    (m) => !q || m.name.toLowerCase().includes(q) || m.area.toLowerCase().includes(q)
  );
  const students = DEMO_STUDENTS.filter(
    (s) => !q || s.name.toLowerCase().includes(q) || s.college.toLowerCase().includes(q)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E9E9EB] bg-white p-4">
        <h2 className="font-display text-base font-extrabold text-[#282C3F]">
          Mess, Student & Reservation Monitoring
        </h2>
        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#686B78]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search messes or students..."
            className="w-full rounded-xl border border-[#E9E9EB] bg-[#F7F7F7] py-2 pl-9 pr-3 text-xs focus:border-[#FC8019] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Mess Management Table */}
      <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
        <h3 className="font-display text-sm font-extrabold text-[#282C3F]">
          Registered Messes ({messes.length})
        </h3>
        <div className="table-wrapper mt-3" tabIndex={0} role="region" aria-label="Registered messes">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E9E9EB] bg-[#F7F7F7] text-[#686B78]">
                <th className="p-3 font-bold">Mess Name</th>
                <th className="p-3 font-bold">Area</th>
                <th className="p-3 font-bold">Rating</th>
                <th className="p-3 font-bold">Hygiene</th>
                <th className="p-3 font-bold">Lunch / Dinner Load</th>
              </tr>
            </thead>
            <tbody>
              {messes.map((m) => (
                <tr key={m.id} className="border-b border-[#E9E9EB] last:border-0">
                  <th className="p-3 font-bold text-[#282C3F]">{m.name}</th>
                  <td className="p-3 text-[#686B78]">{m.area}</td>
                  <td className="p-3 font-bold text-[#267E3E]">★ {m.rating}</td>
                  <td className="p-3 font-semibold">{m.hygieneScore}%</td>
                  <td className="p-3">
                    {m.slots.lunch.reserved}/{m.slots.lunch.capacity} L •{' '}
                    {m.slots.dinner.reserved}/{m.slots.dinner.capacity} D
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Management Table */}
      <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
        <h3 className="font-display text-sm font-extrabold text-[#282C3F]">
          Student Subscribers ({students.length} sample records)
        </h3>
        <div className="table-wrapper mt-3" tabIndex={0} role="region" aria-label="Student subscribers">
          <table className="w-full min-w-[580px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E9E9EB] bg-[#F7F7F7] text-[#686B78]">
                <th className="p-3 font-bold">Student</th>
                <th className="p-3 font-bold">College</th>
                <th className="p-3 font-bold">Active Pass</th>
                <th className="p-3 font-bold">Credits Left</th>
                <th className="p-3 font-bold">Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id} className="border-b border-[#E9E9EB] last:border-0">
                  <th className="p-3 font-bold text-[#282C3F]">{s.name}</th>
                  <td className="p-3 text-[#686B78]">{s.college}</td>
                  <td className="p-3">{s.plan}</td>
                  <td className="p-3 font-bold text-[#FC8019]">
                    {s.id === 'stu-aarav' ? state.subscription.remainingCredits : s.credits}
                  </td>
                  <td className="p-3">
                    <span className="rounded-full bg-[#ECFDF3] px-2.5 py-0.5 text-[11px] font-bold text-[#267E3E]">
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Live Reservation Monitoring */}
      <div className="rounded-2xl border border-[#E9E9EB] bg-white p-5">
        <h3 className="font-display text-sm font-extrabold text-[#282C3F]">
          Live Reservation Feed ({state.reservations.length})
        </h3>
        <div className="mt-3 space-y-2">
          {state.reservations.slice(0, 6).map((r) => (
            <div
              key={r.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F7F7F7] px-3.5 py-2.5 text-xs"
            >
              <span>
                <strong>{r.studentName}</strong> → {r.messName} ({formatSlotLabel(r.slot)},{' '}
                {formatDateShort(r.date)})
              </span>
              <StatusBadge status={r.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
