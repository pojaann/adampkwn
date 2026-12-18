import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Star,
  UserCheck,
} from 'lucide-react';
import { useYahuud } from '../context/YahuudContext';
import { ProductCard } from '../components/marketplace/ProductCard';
import { formatRupiah } from '../utils/format';

export const StallDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const {
    stalls,
    products,
    buyerProfile,
    toggleSavedStall,
    openChatWithStall,
    cart,
    cartStall,
    cartTotal,
    cartCount,
    setIsCartOpen,
  } = useYahuud();

  const stall = stalls.find((s) => s.id === id);

  if (!stall) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
        <h1 className="text-lg font-extrabold text-slate-900">
          Lapak Tidak Ditemukan
        </h1>
        <p className="text-sm text-slate-500">
          Maaf, lapak UMKM yang kamu cari tidak tersedia atau telah dihapus.
        </p>
        <Link
          to="/jelajah"
          className="inline-flex px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
        >
          Kembali ke Jelajah Lapak
        </Link>
      </div>
    );
  }

  const stallProducts = products.filter((p) => p.stallId === stall.id);
  const isSaved = buyerProfile.savedStallIds.includes(stall.id);
  const waUrl = `https://wa.me/${stall.whatsappNumber}?text=${encodeURIComponent(
    `Halo ${stall.name}, saya mahasiswa dari ${buyerProfile.faculty} ingin bertanya soal Pre-Order di Yahuud.`
  )}`;

  return (
    <div className="space-y-6">
      {/* Storefront Header Card */}
      <section className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xs">
        <div
          className={`p-5 sm:p-7 border-b border-slate-100 ${
            stall.isSponsored
              ? 'bg-gradient-to-r from-amber-50 via-white to-emerald-50'
              : 'bg-gradient-to-r from-emerald-50/70 via-white to-slate-50'
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center text-4xl shrink-0">
                {stall.bannerEmoji}
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    {stall.category}
                  </span>
                  {stall.isVerified && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-600 text-white">
                      <CheckCircle2 className="w-3.5 h-3.5" /> UMKM Terverifikasi Kampus
                    </span>
                  )}
                  {stall.isSponsored && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                      <Sparkles className="w-3.5 h-3.5" /> Bersponsor
                    </span>
                  )}
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      stall.isOpenPO
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {stall.isOpenPO ? 'Sedang Buka Pre-Order' : 'Sedang Tutup PO'}
                  </span>
                </div>

                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {stall.name}
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                  {stall.description}
                </p>

                <div className="flex items-center flex-wrap gap-x-4 gap-y-1.5 pt-1 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1 font-bold text-slate-800">
                    <UserCheck className="w-4 h-4 text-emerald-600" />
                    Pemilik: {stall.ownerName}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-slate-800">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                    {stall.rating.toFixed(1)} ({stall.reviewCount} ulasan)
                  </span>
                  <span className="font-semibold text-slate-700">
                    {stall.totalOrders}+ PO selesai ({stall.onTimeScore}% tepat waktu)
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons: Hubungi Penjual & Simpan */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => openChatWithStall(stall.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Hubungi Penjual</span>
              </button>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-bold transition-colors"
              >
                <span>WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => toggleSavedStall(stall.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-amber-50 border-amber-300 text-amber-800'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                <span>{isSaved ? 'Tersimpan' : 'Simpan'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Pick-Up Point & Slots Info Bar */}
        <div className="px-5 sm:px-7 py-4 bg-slate-50/80 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-500 uppercase text-[10px]">
                Titik Pick-Up Resmi Kampus
              </p>
              <p className="font-bold text-slate-900 mt-0.5">{stall.pickupPoint}</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-500 uppercase text-[10px]">
                Jadwal Slot Pick-Up Tersedia
              </p>
              <div className="flex flex-wrap gap-1 mt-1">
                {stall.pickupSlots.map((slot) => (
                  <span
                    key={slot}
                    className="px-2 py-0.5 rounded-md bg-white border border-slate-200 font-semibold text-slate-700"
                  >
                    {slot}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <ShoppingBag className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-500 uppercase text-[10px]">
                Jam Operasional Lapak
              </p>
              <p className="font-bold text-slate-900 mt-0.5">
                {stall.operationalHours}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Active Cart Banner for This Stall */}
      {cart.length > 0 && cartStall?.id === stall.id && (
        <div className="rounded-2xl bg-emerald-600 text-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold">
                {cartCount} Item di Keranjang PO ({stall.name})
              </p>
              <p className="text-xs text-emerald-100">
                Subtotal: {formatRupiah(cartTotal)} • Siap pilih jadwal pick-up & bayar
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold transition-colors cursor-pointer self-start sm:self-center"
          >
            Checkout Pre-Order Sekarang
          </button>
        </div>
      )}

      {/* Katalog Menu Pre-Order */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Katalog Pre-Order ({stallProducts.length} Menu)
            </h2>
            <p className="text-xs text-slate-500">
              Pesan sebelum kuota harian habis dan ambil tepat waktu tanpa antre.
            </p>
          </div>
        </div>

        {stallProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
            Lapak ini belum memiliki menu aktif saat ini.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {stallProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showStallLink={false}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
