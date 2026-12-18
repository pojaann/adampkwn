import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, RefreshCw } from 'lucide-react';
import { useYahuud } from '../../context/YahuudContext';
import { OrderStatus } from '../../types';
import { formatDateTimeID, formatRupiah } from '../../utils/format';
import {
  ORDER_STEPS,
  OrderProgressTracker,
} from '../../components/common/OrderProgressTracker';

const NEXT_STATUS_ACTION: Partial<
  Record<OrderStatus, { next: OrderStatus; label: string }>
> = {
  'Menunggu Konfirmasi': { next: 'Diterima Penjual', label: 'Terima Pesanan PO' },
  'Diterima Penjual': { next: 'Sedang Disiapkan', label: 'Mulai Masak / Siapkan' },
  'Sedang Disiapkan': {
    next: 'Siap Diambil (Pick-Up)',
    label: 'Tandai Siap Diambil (Pick-Up)',
  },
  'Siap Diambil (Pick-Up)': {
    next: 'Selesai',
    label: 'Konfirmasi Diambil Pembeli (Selesai)',
  },
};

export const SellerOrdersPage: React.FC = () => {
  const { sellerStall, orders, updateOrderStatus, setRole } = useYahuud();
  const [statusFilter, setStatusFilter] = useState<string>('Semua');

  const stallOrders = orders.filter((o) => o.stallId === sellerStall.id);
  const filteredOrders =
    statusFilter === 'Semua'
      ? stallOrders
      : stallOrders.filter((o) => o.status === statusFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Pesanan Masuk ({sellerStall.name})
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Perbarui progres pesanan secara real-time. Pembeli akan langsung melihat status & notifikasinya.
          </p>
        </div>

        <Link
          to="/pesanan"
          onClick={() => setRole('buyer')}
          className="inline-flex items-center gap-1.5 self-start px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-xs font-bold text-emerald-800"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Cek Tampilan di Mode Pembeli</span>
        </Link>
      </div>

      {/* Status Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['Semua', ...ORDER_STEPS.map((s) => s.status)].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
              statusFilter === st
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
          Belum ada pesanan pada status "{statusFilter}".
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const nextAction = NEXT_STATUS_ACTION[order.status];
            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-4 shadow-2xs"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-extrabold font-mono px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800">
                        #{order.id}
                      </span>
                      <span className="text-sm font-extrabold text-slate-900">
                        {order.buyerName}
                      </span>
                      <span className="text-xs text-slate-500">
                        ({order.buyerFaculty})
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Masuk: {formatDateTimeID(order.createdAt)} • Metode: {order.paymentMethod} ({order.paymentRef})
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      Slot {order.pickupSlot}
                    </span>
                    <span className="text-xs font-extrabold font-mono px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">
                      PIN: {order.pickupPin}
                    </span>
                  </div>
                </div>

                {/* Progress Tracker */}
                <OrderProgressTracker
                  currentStatus={order.status}
                  pickupPin={order.pickupPin}
                  pickupPoint={order.pickupPoint}
                />

                {/* Items & Notes */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
                  <div className="lg:col-span-2 space-y-1.5">
                    {order.items.map((item) => (
                      <div
                        key={item.productId}
                        className="flex items-center justify-between text-xs sm:text-sm"
                      >
                        <span className="font-medium text-slate-700">
                          {item.emoji} {item.quantity}x {item.name}
                        </span>
                        <span className="font-bold text-slate-900">
                          {formatRupiah(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                    {order.notes && (
                      <div className="mt-2 px-3 py-2 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900">
                        <strong>Catatan Pembeli:</strong> "{order.notes}"
                      </div>
                    )}
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex flex-col justify-between gap-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Total Pembayaran</span>
                      <span className="font-extrabold text-emerald-700 text-sm">
                        {formatRupiah(order.totalAmount)}
                      </span>
                    </div>
                    <div className="flex items-start gap-1.5 text-slate-600">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{order.pickupPoint}</span>
                    </div>
                  </div>
                </div>

                {/* Seller Status Controls */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-bold text-slate-600">
                      Ubah Status Manual:
                    </label>
                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateOrderStatus(order.id, e.target.value as OrderStatus)
                      }
                      className="px-3 py-1.5 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500"
                    >
                      {ORDER_STEPS.map((s) => (
                        <option key={s.status} value={s.status}>
                          {s.status}
                        </option>
                      ))}
                    </select>
                  </div>

                  {nextAction && (
                    <button
                      type="button"
                      onClick={() => updateOrderStatus(order.id, nextAction.next)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs cursor-pointer"
                    >
                      <span>{nextAction.label}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
