import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { MobileBottomNav } from '../components/MobileBottomNav';

export const StudentLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-white text-[#282C3F]">
      <Navbar />
      <main className="min-w-0 flex-1 pb-16 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
};
