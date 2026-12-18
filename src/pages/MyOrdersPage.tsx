import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Receipt,
  RefreshCw,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { useYahuud } from '../context/YahuudContext';
import { Order } from '../types';
import { formatDateTimeID, formatRupiah } from '../utils/format';
import { OrderProgressTracker } from '../components/common/OrderProgressTracker';
import { ReceiptModal } from '../components/common/ReceiptModal';

export const MyOrdersPage: React.FC = () => {
  const {
    orders,
    buyerProfile,
    updateOrderStatus,
    rateOrder,
    openChatWithStall,
    setRole,
  } = useYahuud();
  const [filterTab, setFilterTab] = useState<'active' | 'completed' | 'all'>('all');
  const [receiptOrder, setReceiptOrder] = useState<Order | null>(null);

  const buyerOrders = orders.filter((o) =>
    o.buyerId ? o.buyerId === 'buyer-1' : o.buyerName === buyerProfile.name
  );
  const filteredOrders = buyerOrders.filter((o) => {
    if (filterTab === 'active') return o.status !== 'Selesai';
    if (filterTab === 'completed') return o.status === 'Selesai';
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Pesanan Pre-Order Saya
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Pantau progres pesanan secara langsung dari penjual hingga siap diambil di titik pick-up.
          </p>
        </div>

        <Link
          to="/penjual/pesanan"
          onClick={() => setRole('seller')}
          className="inline-flex items-center gap-1.5 self-start px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 hover:bg-amber-100 text-xs font-bold text-amber-800 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Simulasikan Update di Mode Penjual</span>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        {[
          { id: 'all', label: `Semua (${buyerOrders.length})` },
          {
            id: 'active',
            label: `Berlangsung (${buyerOrders.filter((o) => o.status !== 'Selesai').length})`,
          },
          {
            id: 'completed',
            label: `Selesai (${buyerOrders.filter((o) => o.status === 'Selesai').length})`,
          },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setFilterTab(t.id as typeof filterTab)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              filterTab === t.id
                ? 'bg-emerald-600 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
          <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="text-sm font-bold text-slate-800">Belum ada pesanan di kategori ini</p>
          <Link
            to="/jelajah"
            className="inline-flex px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
          >
            Mulai Pre-Order Sekarang
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-4 shadow-2xs"
            >
              {/* Top Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center flex-wrap gap-2">
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-mono">
                    #{order.id}
                  </span>
                  <Link
                    to={`/lapak/${order.stallId}`}
                    className="text-sm font-extrabold text-emerald-700 hover:underline"
                  >
                    {order.stallName}
                  </Link>
                  <span className="text-xs text-slate-400">•</span>
                  <span className="text-xs text-slate-500">
                    {formatDateTimeID(order.createdAt)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      order.status === 'Selesai'
                        ? 'bg-emerald-100 text-emerald-800'
                        : order.status === 'Siap Diambil (Pick-Up)'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-sky-100 text-sky-800'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

              {/* 5-step Order Progress Tracker */}
              <div className="py-1">
                <OrderProgressTracker
                  currentStatus={order.status}
                  pickupPin={order.pickupPin}
                  pickupPoint={order.pickupPoint}
                />
              </div>

              {/* Items + Pick-Up Metadata */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
                <div className="lg:col-span-2 space-y-1.5">
                  {order.items.map((item) => (
                    <div
                      key={item.productId}
                      className="flex items-center justify-between text-xs sm:text-sm"
                    >
                      <span className="text-slate-700 font-medium">
                        {item.emoji} {item.quantity}x {item.name}
                      </span>
                      <span className="font-bold text-slate-900">
                        {formatRupiah(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                  {order.notes && (
                    <p className="text-xs text-slate-500 italic">
                      Catatan: "{order.notes}"
                    </p>
                  )}
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Total Bayar ({order.paymentMethod})</span>
                    <span className="font-extrabold text-emerald-700 text-sm">
                      {formatRupiah(order.totalAmount)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>Jadwal Pick-Up: <strong>{order.pickupSlot}</strong></span>
                  </div>
                  <div className="flex items-start gap-1.5 text-slate-600">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{order.pickupPoint}</span>
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setReceiptOrder(order)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
                  >
                    <Receipt className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Struk Digital & PIN</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openChatWithStall(order.stallId)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Hubungi Penjual</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {order.status === 'Siap Diambil (Pick-Up)' && (
                    <button
                      type="button"
                      onClick={() => updateOrderStatus(order.id, 'Selesai')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Konfirmasi Sudah Diambil</span>
                    </button>
                  )}

                  {order.status === 'Selesai' && !order.ratingGiven && (
                    <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl">
                      <span className="text-[11px] font-bold text-amber-800">
                        Beri Rating:
                      </span>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => rateOrder(order.id, star)}
                          aria-label={`Beri bintang ${star}`}
                          className="text-amber-400 hover:text-amber-500 hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star className="w-4 h-4 fill-current" />
                        </button>
                      ))}
                    </div>
                  )}

                  {order.status === 'Selesai' && order.ratingGiven && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      Rating kamu: {order.ratingGiven}/5
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ReceiptModal order={receiptOrder} onClose={() => setReceiptOrder(null)} />
    </div>
  );
};
