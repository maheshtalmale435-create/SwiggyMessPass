import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E9E9EB] bg-[#282C3F] pb-20 text-white md:pb-10">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FC8019] text-white">
                <span className="font-display text-lg font-extrabold">M</span>
              </div>
              <div>
                <span className="font-display block text-base font-extrabold">
                  Swiggy <span className="text-[#FC8019]">MessPass</span>
                </span>
                <span className="text-[11px] text-white/70">Flexible Student Dining</span>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-white/75">
              One Pass. Multiple Messes. Your Choice Every Day. Built for college students,
              hostelers, and PG residents across India.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-extrabold tracking-wider text-white/90 uppercase">
              For Students
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-white/75">
              <li><Link to="/explore" className="hover:text-[#FC8019]">Explore Nearby Messes</Link></li>
              <li><Link to="/plans" className="hover:text-[#FC8019]">Weekly & Monthly Plans</Link></li>
              <li><Link to="/subscription" className="hover:text-[#FC8019]">My Subscription & Calendar</Link></li>
              <li><Link to="/reserve" className="hover:text-[#FC8019]">Reserve or Swap Meals</Link></li>
              <li><Link to="/orders" className="hover:text-[#FC8019]">Digital QR Meal Pass</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold tracking-wider text-white/90 uppercase">
              Partner & Platform
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-white/75">
              <li><Link to="/partner" className="hover:text-[#FC8019]">Mess Partner Dashboard</Link></li>
              <li><Link to="/partner/forecast" className="hover:text-[#FC8019]">Demand Forecasting</Link></li>
              <li><Link to="/admin" className="hover:text-[#FC8019]">Admin Operations Console</Link></li>
              <li><Link to="/plans#faq" className="hover:text-[#FC8019]">About & Fair Usage Policy</Link></li>
              <li><Link to="/profile" className="hover:text-[#FC8019]">Privacy Policy & Terms (Demo)</Link></li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-xs font-extrabold tracking-wider text-white/90 uppercase">
              Contact & Campus Desk
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs text-white/75">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FC8019]" aria-hidden="true" />
                <span>Kothrud Student Hub, Paud Road, Pune 411038</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#FC8019]" aria-hidden="true" />
                <span>support@messpass.demo</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#FC8019]" aria-hidden="true" />
                <span>+91 80 4568 1900 (Demo Helpline)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-white/60 sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} Swiggy MessPass Concept Prototype. All pricing, payments, and QR scans are simulated locally.</p>
          <div className="flex gap-4">
            <Link to="/plans" className="hover:text-white">Terms</Link>
            <Link to="/profile" className="hover:text-white">Privacy</Link>
            <Link to="/explore" className="hover:text-white">Hygiene Standards</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
