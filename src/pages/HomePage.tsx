import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Flame,
  MapPin,
  ShieldCheck,
  Sparkles,
  Store,
  Zap,
} from 'lucide-react';
import { useYahuud } from '../context/YahuudContext';
import { CATEGORIES } from '../data/seedData';
import { StallCard } from '../components/marketplace/StallCard';
import { ProductCard } from '../components/marketplace/ProductCard';
import { LeaderboardWidget } from '../components/marketplace/LeaderboardWidget';

const CATEGORY_EMOJI: Record<string, string> = {
  'Makanan Berat': '🍛',
  'Minuman & Kopi': '☕',
  Camilan: '🥟',
  'Jasa & Print': '🖨️',
  ATK: '📐',
};

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { stalls, products, buyerProfile, searchQuery, setRole } = useYahuud();

  const sponsoredStalls = stalls.filter((s) => s.isSponsored);
  const bestSellerProducts = products.filter((p) => p.isBestSeller).slice(0, 4);

  // Personalized recommendations: prioritize stalls open & near user's faculty or top rated
  const recommendedStalls = [...stalls]
    .sort((a, b) => {
      const aMatch = a.pickupPoint
        .toLowerCase()
        .includes(buyerProfile.faculty.toLowerCase())
        ? 1
        : 0;
      const bMatch = b.pickupPoint
        .toLowerCase()
        .includes(buyerProfile.faculty.toLowerCase())
        ? 1
        : 0;
      if (aMatch !== bMatch) return bMatch - aMatch;
      return b.rating - a.rating;
    })
    .slice(0, 3);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchMatchingStalls = normalizedQuery
    ? stalls.filter(
        (s) =>
          s.name.toLowerCase().includes(normalizedQuery) ||
          s.category.toLowerCase().includes(normalizedQuery) ||
          s.pickupPoint.toLowerCase().includes(normalizedQuery)
      )
    : [];
  const searchMatchingProducts = normalizedQuery
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(normalizedQuery) ||
          p.description.toLowerCase().includes(normalizedQuery)
      )
    : [];

  return (
    <div className="space-y-7">
      {/* Live Search Preview Banner when user types in top header */}
      {normalizedQuery && (
        <section className="bg-white rounded-2xl border-2 border-emerald-500 p-4 sm:p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                Hasil Pencarian Cepat: "{searchQuery}"
              </h2>
              <p className="text-xs text-slate-500">
                Ditemukan {searchMatchingStalls.length} lapak dan{' '}
                {searchMatchingProducts.length} menu
              </p>
            </div>
            <Link
              to="/jelajah"
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
            >
              <span>Buka Filter Lengkap</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {searchMatchingStalls.length === 0 && searchMatchingProducts.length === 0 ? (
            <p className="text-xs text-slate-500 py-2">
              Tidak ada lapak atau menu yang cocok. Coba kata kunci lain seperti "Geprek", "Kopi", atau "Print".
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {searchMatchingStalls.slice(0, 3).map((stall) => (
                <StallCard key={stall.id} stall={stall} compact />
              ))}
              {searchMatchingProducts.slice(0, 3).map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-600 text-white p-6 sm:p-8 shadow-lg shadow-emerald-600/15">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 left-1/3 w-64 h-64 rounded-full bg-amber-400/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs border border-white/20 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-amber-300" />
              <span>Yakin dan aman hadirkan usaha unggulan digital</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
              Pre-Order UMKM Kampus Tanpa Antre, Ambil di Titik Terdekat!
            </h1>

            <p className="text-sm sm:text-base text-emerald-50 leading-relaxed max-w-xl">
              Halo <span className="font-bold text-white">{buyerProfile.name.split(' ')[0]}</span> ({buyerProfile.faculty}), pesan makanan, kopi, hingga jasa print dari UMKM terverifikasi sekitar kampus dengan QRIS & E-Wallet.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/jelajah"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm shadow-sm transition-all"
              >
                <Compass className="w-4 h-4" />
                <span>Jelajah Lapak Kampus</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  setRole('seller');
                  navigate('/penjual');
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-sm transition-all cursor-pointer"
              >
                <Store className="w-4 h-4" />
                <span>Masuk Mode Penjual</span>
              </button>
            </div>
          </div>

          {/* Quick Campus Metrics Card */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-3 shrink-0 lg:w-64">
            <div className="rounded-2xl bg-white/15 backdrop-blur-xs border border-white/20 p-3.5">
              <p className="text-[11px] font-semibold text-emerald-100 uppercase">
                Titik Pick-Up Preferensi
              </p>
              <p className="text-xs sm:text-sm font-bold text-white mt-1 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="truncate">{buyerProfile.defaultPickupPreference}</span>
              </p>
            </div>
            <div className="rounded-2xl bg-white/15 backdrop-blur-xs border border-white/20 p-3.5">
              <p className="text-[11px] font-semibold text-emerald-100 uppercase">
                Lapak Aktif Hari Ini
              </p>
              <p className="text-lg font-extrabold text-white mt-0.5">
                {stalls.filter((s) => s.isOpenPO).length} UMKM Terverifikasi
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Kategori Pills */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            Kategori Kebutuhan Kampus
          </h2>
          <Link
            to="/jelajah"
            className="text-xs font-bold text-emerald-700 hover:underline inline-flex items-center gap-1"
          >
            Semua Kategori <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => navigate(`/jelajah?kategori=${encodeURIComponent(cat)}`)}
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/50 transition-all text-left shadow-2xs cursor-pointer group"
            >
              <span className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-white flex items-center justify-center text-xl shrink-0">
                {CATEGORY_EMOJI[cat]}
              </span>
              <span className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-emerald-800">
                {cat}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Lapak Unggulan (Iklan / Sponsored Slot) */}
      {sponsoredStalls.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                  Lapak Unggulan (Iklan)
                </h2>
                <p className="text-xs text-slate-500">
                  Promosi resmi UMKM mitra Yahuud dengan kuota PO aktif hari ini
                </p>
              </div>
            </div>
            <Link
              to="/jelajah"
              className="text-xs font-bold text-amber-700 hover:underline shrink-0"
            >
              Lihat Lainnya
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sponsoredStalls.map((stall) => (
              <StallCard key={stall.id} stall={stall} />
            ))}
          </div>
        </section>
      )}

      {/* Rekomendasi Untukmu + Leaderboard Widget */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-emerald-600" />
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                  Rekomendasi Untukmu
                </h2>
                <p className="text-xs text-slate-500">
                  Pilihan populer dekat {buyerProfile.faculty}
                </p>
              </div>
            </div>
            <Link
              to="/jelajah"
              className="text-xs font-bold text-emerald-700 hover:underline"
            >
              Jelajah Semua
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {recommendedStalls.map((stall) => (
              <StallCard key={stall.id} stall={stall} />
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          <LeaderboardWidget limit={4} />
        </div>
      </section>

      {/* Menu Best Seller Hari Ini */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-500 fill-amber-500" />
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                Menu Best Seller Kampus
              </h2>
              <p className="text-xs text-slate-500">
                Paling banyak di-PO mahasiswa minggu ini
              </p>
            </div>
          </div>
          <Link
            to="/leaderboard"
            className="text-xs font-bold text-emerald-700 hover:underline"
          >
            Semua Best Seller
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {bestSellerProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};
