import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  Megaphone,
  Package,
  Power,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { useYahuud } from '../../context/YahuudContext';
import { formatRupiah } from '../../utils/format';
import { OrderStatus } from '../../types';

const NEXT_STATUS_MAP: Partial<Record<OrderStatus, { next: OrderStatus; label: string }>> = {
  'Menunggu Konfirmasi': { next: 'Diterima Penjual', label: 'Terima Pesanan' },
  'Diterima Penjual': { next: 'Sedang Disiapkan', label: 'Mulai Siapkan' },
  'Sedang Disiapkan': { next: 'Siap Diambil (Pick-Up)', label: 'Siap Pick-Up' },
  'Siap Diambil (Pick-Up)': { next: 'Selesai', label: 'Selesaikan Order' },
};

export const SellerDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    sellerStall,
    toggleSellerOpenPO,
    orders,
    products,
    transactions,
    updateOrderStatus,
    setRole,
  } = useYahuud();

  const stallOrders = orders.filter((o) => o.stallId === sellerStall.id);
  const activeOrders = stallOrders.filter((o) => o.status !== 'Selesai');
  const stallProducts = products.filter((p) => p.stallId === sellerStall.id);
  const stallTx = transactions.filter((t) => t.stallId === sellerStall.id);

  const grossRevenue = stallTx
    .filter((t) => t.type === 'Penjualan PO')
    .reduce((sum, t) => sum + t.amount, 0);
  const adExpenses = stallTx
    .filter((t) => t.type === 'Biaya Iklan')
    .reduce((sum, t) => sum + t.amount, 0);
  const netIncome = grossRevenue - adExpenses;

  return (
    <div className="space-y-6">
      {/* Top Seller Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-3xl shrink-0">
            {sellerStall.bannerEmoji}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-lg sm:text-2xl font-extrabold text-slate-900">
                {sellerStall.name}
              </h1>
              <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                <CheckCircle2 className="w-3.5 h-3.5" /> Mitra Terverifikasi
              </span>
              {sellerStall.isSponsored && (
                <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                  <Sparkles className="w-3.5 h-3.5" /> Iklan Aktif
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Pemilik: {sellerStall.ownerName} • Titik Pick-Up: {sellerStall.pickupPoint}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Open / Close PO Toggle */}
          <button
            type="button"
            onClick={toggleSellerOpenPO}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
              sellerStall.isOpenPO
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600'
                : 'bg-rose-600 hover:bg-rose-700 text-white border-rose-600'
            }`}
          >
            <Power className="w-4 h-4" />
            <span>{sellerStall.isOpenPO ? 'Status: Buka Pre-Order' : 'Status: Tutup PO'}</span>
          </button>

          <Link
            to={`/lapak/${sellerStall.id}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs sm:text-sm font-bold text-slate-700"
          >
            <span>Etalase</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => {
              setRole('buyer');
              navigate('/');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Mode Pembeli</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Pesanan PO Aktif</span>
            <ClipboardList className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{activeOrders.length}</p>
          <p className="text-[11px] text-slate-500">
            Dari total {stallOrders.length} pesanan masuk
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Pendapatan Kotor</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-700">
            {formatRupiah(grossRevenue)}
          </p>
          <p className="text-[11px] text-slate-500">Total penjualan Pre-Order</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Pengeluaran Iklan</span>
            <Megaphone className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">
            {formatRupiah(adExpenses)}
          </p>
          <p className="text-[11px] text-slate-500">Tagihan billing ke Yahuud</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Pendapatan Bersih</span>
            <Wallet className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">
            {formatRupiah(netIncome)}
          </p>
          <p className="text-[11px] text-emerald-700 font-semibold">
            {stallProducts.length} menu aktif di katalog
          </p>
        </div>
      </div>

      {/* Ad Promotion Callout if not sponsored */}
      {!sellerStall.isSponsored && (
        <div className="rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                Tingkatkan Order PO dengan Slot "Lapak Unggulan (Iklan)"
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Tampilkan lapak kamu di halaman utama mahasiswa dengan sistem billing transparan ke penyedia layanan Yahuud mulai Rp15.000/hari.
              </p>
            </div>
          </div>
          <Link
            to="/penjual/iklan"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold shrink-0 self-start sm:self-center"
          >
            <span>Pasang Iklan Sekarang</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Active Orders + Quick Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-slate-900">
              Antrean Pesanan PO Aktif ({activeOrders.length})
            </h2>
            <Link
              to="/penjual/pesanan"
              className="text-xs font-bold text-emerald-700 hover:underline inline-flex items-center gap-1"
            >
              Kelola Semua <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {activeOrders.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500">
              Semua pesanan sudah selesai. Siap menerima pesanan PO berikutnya!
            </div>
          ) : (
            <div className="space-y-3">
              {activeOrders.map((order) => {
                const nextAction = NEXT_STATUS_MAP[order.status];
                return (
                  <div
                    key={order.id}
                    className="rounded-xl border border-slate-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-extrabold font-mono text-slate-900">
                          #{order.id}
                        </span>
                        <span className="text-xs font-bold text-emerald-700">
                          {order.buyerName}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">
                          Slot {order.pickupSlot}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">
                        {order.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')} •{' '}
                        <strong className="text-slate-900">
                          {formatRupiah(order.totalAmount)}
                        </strong>
                      </p>
                      <p className="text-[11px] font-semibold text-slate-500">
                        Status saat ini: <span className="text-slate-800">{order.status}</span> • PIN: <span className="font-mono font-bold text-emerald-700">{order.pickupPin}</span>
                      </p>
                    </div>

                    {nextAction && (
                      <button
                        type="button"
                        onClick={() => updateOrderStatus(order.id, nextAction.next)}
                        className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shrink-0 cursor-pointer self-start sm:self-center"
                      >
                        {nextAction.label}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Navigation */}
        <div className="space-y-3">
          <Link
            to="/penjual/katalog"
            className="block bg-white rounded-2xl border border-slate-200 hover:border-emerald-300 p-4 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-slate-900">Kelola Katalog Menu</p>
                <p className="text-xs text-slate-500">
                  Tambah, ubah harga, & atur kuota PO harian
                </p>
              </div>
            </div>
          </Link>

          <Link
            to="/penjual/iklan"
            className="block bg-white rounded-2xl border border-slate-200 hover:border-amber-300 p-4 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <Megaphone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-slate-900">Pusat Iklan & Billing</p>
                <p className="text-xs text-slate-500">
                  Pasang Lapak Unggulan & bayar tagihan ke Yahuud
                </p>
              </div>
            </div>
          </Link>

          <Link
            to="/penjual/keuangan"
            className="block bg-white rounded-2xl border border-slate-200 hover:border-emerald-300 p-4 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-slate-900">Buku Kas & Transaksi</p>
                <p className="text-xs text-slate-500">
                  Rekap pemasukan PO, biaya iklan, & laba bersih
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};
