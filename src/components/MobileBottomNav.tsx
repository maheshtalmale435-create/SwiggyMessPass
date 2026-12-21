import React from 'react';
import { NavLink } from 'react-router-dom';
import { CalendarCheck, Compass, Home, QrCode, Wallet } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-semibold transition-colors ${
      isActive ? 'text-[#FC8019]' : 'text-[#686B78]'
    }`;

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-[#E9E9EB] bg-white/95 backdrop-blur-sm md:hidden"
    >
      <NavLink to="/" end className={linkClass}>
        <Home className="h-5 w-5" aria-hidden="true" />
        <span>Home</span>
      </NavLink>
      <NavLink to="/explore" className={linkClass}>
        <Compass className="h-5 w-5" aria-hidden="true" />
        <span>Explore</span>
      </NavLink>
      <NavLink to="/subscription" className={linkClass}>
        <CalendarCheck className="h-5 w-5" aria-hidden="true" />
        <span>My Pass</span>
      </NavLink>
      <NavLink to="/orders" className={linkClass}>
        <QrCode className="h-5 w-5" aria-hidden="true" />
        <span>QR Pass</span>
      </NavLink>
      <NavLink to="/wallet" className={linkClass}>
        <Wallet className="h-5 w-5" aria-hidden="true" />
        <span>Wallet</span>
      </NavLink>
    </nav>
  );
};
