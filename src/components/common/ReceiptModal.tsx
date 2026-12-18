import React from 'react';
import { CheckCircle2, MapPin, Printer, ShieldCheck, X } from 'lucide-react';
import { Order } from '../../types';
import { formatDateTimeID, formatRupiah } from '../../utils/format';

interface ReceiptModalProps {
  order: Order | null;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ order, onClose }) => {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-[2px]">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">
              Struk Digital Pre-Order
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup struk"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Status Banner */}
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-center">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              <span>Pembayaran Lunas ({order.paymentMethod})</span>
            </div>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">
              {formatRupiah(order.totalAmount)}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5 font-mono">
              ID Transaksi: {order.transactionId} • Ref: {order.paymentRef}
            </p>
          </div>

          {/* Pick-up PIN Highlight */}
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold text-amber-800 uppercase">
                PIN Pengambilan (Pick-Up)
              </p>
              <p className="text-xs text-amber-700 mt-0.5">
                Tunjukkan PIN ini ke penjual
              </p>
            </div>
            <span className="px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-lg font-extrabold tracking-widest text-emerald-700">
              {order.pickupPin}
            </span>
          </div>

          {/* Details */}
          <div className="text-xs space-y-2 border-y border-dashed border-slate-200 py-3">
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Nomor PO</span>
              <span className="font-bold text-slate-800">{order.id}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Lapak UMKM</span>
              <span className="font-bold text-slate-800">{order.stallName}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Pembeli</span>
              <span className="font-semibold text-slate-800">
                {order.buyerName} ({order.buyerFaculty})
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Jadwal Pick-Up</span>
              <span className="font-bold text-amber-700">{order.pickupSlot}</span>
            </div>
            <div className="flex justify-between gap-2 items-start">
              <span className="text-slate-500 shrink-0">Titik Pick-Up</span>
              <span className="font-semibold text-slate-800 text-right inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                {order.pickupPoint}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Waktu Transaksi</span>
              <span className="text-slate-700">{formatDateTimeID(order.createdAt)}</span>
            </div>
          </div>

          {/* Items */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-700">Rincian Pesanan</p>
            {order.items.map((item) => (
              <div
                key={item.productId}
                className="flex items-center justify-between text-xs"
              >
                <span className="text-slate-700">
                  {item.emoji} {item.quantity}x {item.name}
                </span>
                <span className="font-semibold text-slate-900">
                  {formatRupiah(item.price * item.quantity)}
                </span>
              </div>
            ))}
            {order.notes && (
              <p className="text-[11px] bg-slate-50 rounded-lg p-2 text-slate-600 border border-slate-100">
                Catatan: "{order.notes}"
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Cetak Struk
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
