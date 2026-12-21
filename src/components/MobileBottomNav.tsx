import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { CalendarCheck, Compass, Home, QrCode, Wallet } from 'lucide-react';

const TABS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/subscription', label: 'My Pass', icon: CalendarCheck },
  { to: '/orders', label: 'QR Pass', icon: QrCode },
  { to: '/wallet', label: 'Wallet', icon: Wallet },
];

export const MobileBottomNav: React.FC = () => {
  const location = useLocation();

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-[#E9E9EB] bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const active = tab.end
          ? location.pathname === tab.to
          : location.pathname.startsWith(tab.to);

        return (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.end}
            className={`relative flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 text-[11px] font-bold transition-colors ${
              active ? 'text-[#FC8019]' : 'text-[#686B78]'
            }`}
          >
            {active && (
              <motion.span
                layoutId="mobile-tab-indicator"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute top-0 h-[2.5px] w-8 rounded-full bg-[#FC8019]"
              />
            )}
            <motion.div whileTap={{ scale: 0.85 }}>
              <Icon className="h-5 w-5" aria-hidden="true" />
            </motion.div>
            <span>{tab.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};
