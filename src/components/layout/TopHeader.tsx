import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  ChevronDown,
  Menu,
  RefreshCw,
  Search,
  ShoppingBag,
  Store,
  User,
  X,
} from 'lucide-react';
import { useYahuud } from '../../context/YahuudContext';
import { Breadcrumbs } from './Breadcrumbs';
import { formatTimeOnlyID } from '../../utils/format';

interface TopHeaderProps {
  onOpenMobileMenu: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ onOpenMobileMenu }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    role,
    setRole,
    buyerProfile,
    sellerStall,
    searchQuery,
    setSearchQuery,
    cartCount,
    setIsCartOpen,
    notifications,
    unreadCountForCurrentRole,
    markAllNotificationsRead,
  } = useYahuud();

  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const desktopProfileRef = useRef<HTMLDivElement>(null);
  const mobileProfileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      const inDesktopProfile =
        desktopProfileRef.current && desktopProfileRef.current.contains(target);
      const inMobileProfile =
        mobileProfileRef.current && mobileProfileRef.current.contains(target);
      if (!inDesktopProfile && !inMobileProfile) {
        setIsProfileMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(target)) {
        setIsNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (location.pathname !== '/jelajah') {
      navigate('/jelajah');
    }
  };

  const roleNotifications = notifications.filter((n) => n.targetRole === role);

  const handleSwitchRole = () => {
    const nextRole = role === 'buyer' ? 'seller' : 'buyer';
    setRole(nextRole);
    setIsProfileMenuOpen(false);
    navigate(nextRole === 'seller' ? '/penjual' : '/');
  };

  const isInnerPage = location.pathname !== '/' && location.pathname !== '/penjual';

  const profileDropdown = isProfileMenuOpen && (
    <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50">
      <div className="px-4 py-2.5 border-b border-slate-100">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-bold text-slate-900 truncate">
            {role === 'seller' ? sellerStall.ownerName : buyerProfile.name}
          </p>
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
              role === 'seller'
                ? 'bg-amber-100 text-amber-800'
                : 'bg-emerald-100 text-emerald-800'
            }`}
          >
            {role === 'seller' ? 'Penjual' : 'Pembeli'}
          </span>
        </div>
        <p className="text-xs text-slate-500 truncate mt-0.5">
          {role === 'seller' ? sellerStall.name : buyerProfile.faculty}
        </p>
      </div>

      <div className="p-1.5 space-y-0.5">
        <button
          type="button"
          onClick={handleSwitchRole}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-4 h-4 shrink-0" />
          <span>
            {role === 'buyer' ? 'Beralih ke Akun Penjual' : 'Beralih ke Mode Pembeli'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setIsProfileMenuOpen(false);
            navigate(role === 'seller' ? '/penjual/profil' : '/profil');
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          {role === 'seller' ? (
            <Store className="w-4 h-4 text-slate-500" />
          ) : (
            <User className="w-4 h-4 text-slate-500" />
          )}
          <span>{role === 'seller' ? 'Profil Usaha & Pengaturan' : 'Profil & Lapak Tersimpan'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setIsProfileMenuOpen(false);
            navigate(role === 'seller' ? '/penjual/pesanan' : '/pesanan');
          }}
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-slate-500" />
            <span>{role === 'seller' ? 'Pesanan Masuk' : 'Pesanan Saya'}</span>
          </span>
          {unreadCountForCurrentRole > 0 && (
            <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-amber-500 text-white">
              {unreadCountForCurrentRole}
            </span>
          )}
        </button>

        {/* Quick cart access inside mobile profile menu */}
        {role === 'buyer' && (
          <button
            type="button"
            onClick={() => {
              setIsProfileMenuOpen(false);
              setIsCartOpen(true);
            }}
            className="md:hidden w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              <ShoppingBag className="w-4 h-4 text-emerald-600" />
              <span>Keranjang Pre-Order</span>
            </span>
            {cartCount > 0 && (
              <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-emerald-600 text-white">
                {cartCount}
              </span>
            )}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* DESKTOP TOP HEADER (md & lg) */}
      <div className="hidden md:flex items-center justify-between gap-4 px-6 h-16">
        {/* Left: Dynamic Breadcrumbs */}
        <div className="min-w-0 shrink">
          <Breadcrumbs />
        </div>

        {/* Center/Right: Prominent Search Box + Actions + Quick Profile */}
        <div className="flex items-center gap-3 flex-1 justify-end max-w-2xl">
          <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Cari makanan, minuman, atau lapak sekitar kampus..."
              className="w-full pl-10 pr-8 py-2 text-sm bg-slate-100/80 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>

          {/* Cart Button */}
          {role === 'buyer' && (
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Buka keranjang pre-order"
              className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200/80 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-amber-500 text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          {/* Notifications Bell */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => {
                const next = !isNotifOpen;
                setIsNotifOpen(next);
                if (next) markAllNotificationsRead();
              }}
              aria-label="Notifikasi"
              className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/70 text-slate-700 border border-slate-200/80 transition-colors cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {unreadCountForCurrentRole > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-rose-500 text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                  {unreadCountForCurrentRole}
                </span>
              )}
            </button>

            {isNotifOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-50">
                <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">
                    Notifikasi ({role === 'seller' ? 'Penjual' : 'Pembeli'})
                  </span>
                  <span className="text-[11px] text-emerald-600 font-semibold">
                    Terbaru
                  </span>
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                  {roleNotifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-500">
                      Belum ada notifikasi baru.
                    </div>
                  ) : (
                    roleNotifications.slice(0, 6).map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          setIsNotifOpen(false);
                          if (n.linkTo) navigate(n.linkTo);
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-800">
                            {n.title}
                          </span>
                          <span className="text-[10px] text-slate-400 shrink-0">
                            {formatTimeOnlyID(n.createdAt)}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {n.message}
                        </p>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Quick Profile Dropdown */}
          <div className="relative" ref={desktopProfileRef}>
            <button
              type="button"
              onClick={() => setIsProfileMenuOpen((v) => !v)}
              className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-xl border border-slate-200 hover:border-emerald-300 bg-white hover:bg-slate-50 transition-all cursor-pointer"
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white ${
                  role === 'seller' ? 'bg-amber-500' : 'bg-emerald-600'
                }`}
              >
                {role === 'seller' ? sellerStall.bannerEmoji : buyerProfile.avatarInitials}
              </div>
              <div className="hidden lg:block text-left max-w-[130px]">
                <p className="text-xs font-bold text-slate-800 truncate">
                  {role === 'seller'
                    ? sellerStall.name
                    : buyerProfile.name.split(' ')[0]}
                </p>
                <p className="text-[10px] text-slate-500 truncate">
                  {role === 'seller' ? 'Akun Penjual' : 'Akun Pembeli'}
                </p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>
            {profileDropdown}
          </div>
        </div>
      </div>

      {/* MOBILE TOP HEADER (< md) - STRICT LEFT-TO-RIGHT ORDER:
          1. Left: Hamburger Menu icon button
          2. Center: Compact functional Search Bar (flex-1)
          3. Right: Profile Logo / Avatar button */}
      <div className="flex md:hidden items-center gap-2.5 px-3 h-14">
        {/* 1. Left: Hamburger Menu */}
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Buka menu navigasi"
          className="p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 shrink-0 cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* 2. Center: Compact Search Bar (flex-1) */}
        <form onSubmit={handleSearchSubmit} className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Cari makanan atau lapak..."
            className="w-full pl-9 pr-7 py-2 text-xs sm:text-sm bg-slate-100 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus pencarian"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </form>

        {/* 3. Right: Profile Logo / Avatar button */}
        <div className="relative shrink-0" ref={mobileProfileRef}>
          <button
            type="button"
            onClick={() => setIsProfileMenuOpen((v) => !v)}
            aria-label="Menu akun dan beralih peran"
            className="relative flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 shadow-2xs cursor-pointer overflow-visible"
          >
            <span
              className={`w-full h-full rounded-xl flex items-center justify-center text-xs font-bold text-white ${
                role === 'seller' ? 'bg-amber-500' : 'bg-emerald-600'
              }`}
            >
              {role === 'seller' ? sellerStall.bannerEmoji : buyerProfile.avatarInitials}
            </span>
            {(unreadCountForCurrentRole > 0 || (role === 'buyer' && cartCount > 0)) && (
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-500 ring-2 ring-white" />
            )}
          </button>
          {profileDropdown}
        </div>
      </div>

      {/* MOBILE SUB-HEADER: Compact Breadcrumbs below top bar on inner pages */}
      {isInnerPage && (
        <div className="md:hidden px-3 py-2 bg-slate-50 border-t border-slate-100">
          <Breadcrumbs compact />
        </div>
      )}
    </header>
  );
};
