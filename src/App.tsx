import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { StudentLayout } from './layouts/StudentLayout';
import { PartnerLayout } from './layouts/PartnerLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { AuthModal } from './components/AuthModal';
import { PaymentCheckoutModal } from './components/PaymentCheckoutModal';
import { MobilePreviewShell } from './components/MobilePreviewShell';
import { ToastContainer } from './components/ToastContainer';

import { HomePage } from './pages/HomePage';
import { ExploreMessesPage } from './pages/ExploreMessesPage';
import { MessDetailsPage } from './pages/MessDetailsPage';
import { SubscriptionPlansPage } from './pages/SubscriptionPlansPage';
import { MySubscriptionPage } from './pages/MySubscriptionPage';
import { ReserveMealPage } from './pages/ReserveMealPage';
import { OrdersAndQrPage } from './pages/OrdersAndQrPage';
import { WalletPage } from './pages/WalletPage';
import { ProfilePage } from './pages/ProfilePage';

import { PartnerOverviewPage } from './pages/partner/PartnerOverviewPage';
import { PartnerMenuPage } from './pages/partner/PartnerMenuPage';
import { PartnerReservationsPage } from './pages/partner/PartnerReservationsPage';
import { PartnerCapacityPage } from './pages/partner/PartnerCapacityPage';
import { PartnerForecastPage } from './pages/partner/PartnerForecastPage';

import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminVerificationPage } from './pages/admin/AdminVerificationPage';
import { AdminDirectoryPage } from './pages/admin/AdminDirectoryPage';
import { AdminDisputesPage } from './pages/admin/AdminDisputesPage';

function AppRoutes() {
  const { mobilePreview, isMobileFrameChild } = useApp();

  if (mobilePreview && !isMobileFrameChild) {
    return (
      <>
        <MobilePreviewShell />
        <ToastContainer />
      </>
    );
  }

  return (
    <HashRouter>
      <Routes>
        {/* Student & Public Routes */}
        <Route element={<StudentLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExploreMessesPage />} />
          <Route path="/mess/:id" element={<MessDetailsPage />} />
          <Route path="/plans" element={<SubscriptionPlansPage />} />
          <Route path="/subscription" element={<MySubscriptionPage />} />
          <Route path="/reserve" element={<ReserveMealPage />} />
          <Route path="/orders" element={<OrdersAndQrPage />} />
          <Route path="/qr" element={<OrdersAndQrPage />} />
          <Route path="/wallet" element={<WalletPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        {/* Mess Partner Portal Routes */}
        <Route path="/partner" element={<PartnerLayout />}>
          <Route index element={<PartnerOverviewPage />} />
          <Route path="menu" element={<PartnerMenuPage />} />
          <Route path="reservations" element={<PartnerReservationsPage />} />
          <Route path="capacity" element={<PartnerCapacityPage />} />
          <Route path="forecast" element={<PartnerForecastPage />} />
        </Route>

        {/* Admin Console Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminOverviewPage />} />
          <Route path="verification" element={<AdminVerificationPage />} />
          <Route path="directory" element={<AdminDirectoryPage />} />
          <Route path="disputes" element={<AdminDisputesPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <AuthModal />
      <PaymentCheckoutModal />
      <ToastContainer />
    </HashRouter>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </MotionConfig>
  );
}

export default App;
