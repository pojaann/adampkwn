import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Award,
  BookOpen,
  ClipboardList,
  Compass,
  ExternalLink,
  Home,
  LayoutDashboard,
  Megaphone,
  Package,
  Receipt,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Store,
  User,
  Wallet,
  X,
} from 'lucide-react';
import { useYahuud } from '../../context/YahuudContext';

interface SidebarProps {
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, onCloseMobile }) => {
  const navigate = useNavigate();
  const {
    role,
    setRole,
    orders,
    sellerStall,
    buyerProfile,
    cartCount,
    setIsCartOpen,
  } = useYahuud();

  const buyerActiveOrdersCount = orders.filter(
    (o) =>
      (o.buyerId ? o.buyerId === 'buyer-1' : o.buyerName === buyerProfile.name) &&
      o.status !== 'Selesai'
  ).length;

  const sellerPendingOrdersCount = orders.filter(
    (o) => o.stallId === sellerStall.id && o.status !== 'Selesai'
  ).length;

  const buyerLinks = [
    { to: '/', label: 'Beranda', icon: Home, end: true },
    { to: '/jelajah', label: 'Jelajah Lapak', icon: Compass },
    { to: '/leaderboard', label: 'Leaderboard & Best Seller', icon: Award },
    {
      to: '/pesanan',
      label: 'Pesanan Saya',
      icon: ShoppingBag,
      badge: buyerActiveOrdersCount > 0 ? buyerActiveOrdersCount : undefined,
    },
    { to: '/riwayat', label: 'Riwayat Transaksi', icon: Receipt },
    { to: '/profil', label: 'Profil Saya', icon: User },
  ];

  const sellerLinks = [
    { to: '/penjual', label: 'Dashboard Penjual', icon: LayoutDashboard, end: true },
    {
      to: '/penjual/pesanan',
      label: 'Pesanan Masuk',
      icon: ClipboardList,
      badge: sellerPendingOrdersCount > 0 ? sellerPendingOrdersCount : undefined,
    },
    { to: '/penjual/katalog', label: 'Kelola Katalog', icon: Package },
    { to: '/penjual/iklan', label: 'Pusat Iklan & Billing', icon: Megaphone },
    { to: '/penjual/keuangan', label: 'Buku Kas & Transaksi', icon: Wallet },
    { to: '/penjual/profil', label: 'Profil Usaha', icon: Store },
  ];

  const links = role === 'buyer' ? buyerLinks : sellerLinks;

  const handleSwitchRole = () => {
    const nextRole = role === 'buyer' ? 'seller' : 'buyer';
    setRole(nextRole);
    navigate(nextRole === 'seller' ? '/penjual' : '/');
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 select-none">
      {/* Logo & Tagline */}
      <div className="px-5 pt-5 pb-4 border-b border-slate-100 flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            navigate(role === 'seller' ? '/penjual' : '/');
            onCloseMobile();
          }}
          className="flex items-center gap-2.5 text-left group"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm shadow-emerald-600/20 group-hover:bg-emerald-700 transition-colors">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-extrabold tracking-tight text-slate-900">
                Yahuud
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 uppercase">
                Kampus
              </span>
            </div>
            <p className="text-[11px] leading-tight text-slate-500 font-medium">
              Usaha Unggulan Digital
            </p>
          </div>
        </button>

        {/* Close button on mobile drawer */}
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Tutup menu"
          className="md:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Role Switcher Badge Card */}
      <div className="px-4 py-3.5 border-b border-slate-100">
        <div
          className={`rounded-xl p-3 border transition-colors ${
            role === 'seller'
              ? 'bg-amber-50/80 border-amber-200'
              : 'bg-emerald-50/80 border-emerald-200'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-2">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-bold px-2 py-0.5 rounded-full ${
                role === 'seller'
                  ? 'bg-amber-500 text-white'
                  : 'bg-emerald-600 text-white'
              }`}
            >
              {role === 'seller' ? (
                <>
                  <Store className="w-3 h-3" /> Mode Penjual
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3 h-3" /> Mode Pembeli
                </>
              )}
            </span>
            {role === 'seller' && (
              <span
                className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                  sellerStall.isOpenPO
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-rose-100 text-rose-700'
                }`}
              >
                {sellerStall.isOpenPO ? 'PO Buka' : 'PO Tutup'}
              </span>
            )}
          </div>

          <p className="text-xs font-semibold text-slate-800 truncate">
            {role === 'seller' ? sellerStall.name : buyerProfile.name}
          </p>
          <p className="text-[11px] text-slate-500 truncate mb-2.5">
            {role === 'seller' ? sellerStall.pickupPoint : buyerProfile.faculty}
          </p>

          <button
            type="button"
            onClick={handleSwitchRole}
            className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40 text-xs font-semibold text-slate-700 transition-all shadow-2xs cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-emerald-600" />
            {role === 'buyer' ? 'Beralih ke Akun Penjual' : 'Beralih ke Mode Pembeli'}
          </button>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <div className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          {role === 'buyer' ? 'Menu Pembeli' : 'Menu Pengusaha UMKM'}
        </div>

        {links.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/20 font-semibold'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-2.5 truncate">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-white' : 'text-slate-500'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`px-2 py-0.5 text-[11px] font-bold rounded-full ${
                        isActive
                          ? 'bg-white text-emerald-700'
                          : 'bg-amber-500 text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}

        {/* Mobile Quick Cart Shortcut + Seller Storefront Preview */}
        {role === 'buyer' && (
          <div className="pt-3 mt-3 border-t border-slate-100 md:hidden">
            <button
              type="button"
              onClick={() => {
                onCloseMobile();
                setIsCartOpen(true);
              }}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4" />
                Keranjang Pre-Order
              </span>
              {cartCount > 0 && (
                <span className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-emerald-600 text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        )}

        {role === 'seller' && (
          <div className="pt-3 mt-3 border-t border-slate-100 space-y-1">
            <div className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Pintasan
            </div>
            <NavLink
              to={`/lapak/${sellerStall.id}`}
              onClick={onCloseMobile}
              className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              <span className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-slate-500" />
                <span>Lihat Etalase Lapak</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </NavLink>
          </div>
        )}
      </nav>

      {/* Footer Trust Badge */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/70">
        <div className="flex items-start gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            <strong className="text-slate-700">Jaminan Yahuud:</strong> Transaksi aman,
            titik pick-up terverifikasi di area kampus.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar (md & lg) */}
      <aside className="hidden md:flex md:flex-col md:w-64 lg:w-72 md:fixed md:inset-y-0 md:left-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Out Drawer Sidebar (< md) */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
          isMobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!isMobileOpen}
      >
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
          onClick={onCloseMobile}
        />
        <aside
          className={`fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-white shadow-2xl transform transition-transform duration-300 ease-out ${
            isMobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {sidebarContent}
        </aside>
      </div>
    </>
  );
};
