import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { YahuudProvider } from './context/YahuudContext';
import { AppShell } from './components/layout/AppShell';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { StallDetailPage } from './pages/StallDetailPage';
import { MyOrdersPage } from './pages/MyOrdersPage';
import { TransactionHistoryPage } from './pages/TransactionHistoryPage';
import { ProfilePage } from './pages/ProfilePage';
import { SellerDashboardPage } from './pages/seller/SellerDashboardPage';
import { SellerOrdersPage } from './pages/seller/SellerOrdersPage';
import { SellerCatalogPage } from './pages/seller/SellerCatalogPage';
import { SellerAdBillingPage } from './pages/seller/SellerAdBillingPage';
import { SellerFinancePage } from './pages/seller/SellerFinancePage';
import { SellerProfilePage } from './pages/seller/SellerProfilePage';

export const App: React.FC = () => {
  return (
    <YahuudProvider>
      <BrowserRouter>
        <AppShell>
          <Routes>
            {/* Buyer Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/jelajah" element={<ExplorePage />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/lapak/:id" element={<StallDetailPage />} />
            <Route path="/pesanan" element={<MyOrdersPage />} />
            <Route path="/riwayat" element={<TransactionHistoryPage />} />
            <Route path="/profil" element={<ProfilePage />} />

            {/* Seller Routes */}
            <Route path="/penjual" element={<SellerDashboardPage />} />
            <Route path="/penjual/pesanan" element={<SellerOrdersPage />} />
            <Route path="/penjual/katalog" element={<SellerCatalogPage />} />
            <Route path="/penjual/iklan" element={<SellerAdBillingPage />} />
            <Route path="/penjual/keuangan" element={<SellerFinancePage />} />
            <Route path="/penjual/profil" element={<SellerProfilePage />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </BrowserRouter>
    </YahuudProvider>
  );
};

export default App;
