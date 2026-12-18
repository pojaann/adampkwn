import React, { useState } from 'react';
import { CheckCircle2, CreditCard, FileText, Receipt, Search } from 'lucide-react';
import { useYahuud } from '../context/YahuudContext';
import { Order } from '../types';
import { formatDateTimeID, formatRupiah } from '../utils/format';
import { ReceiptModal } from '../components/common/ReceiptModal';

export const TransactionHistoryPage: React.FC = () => {
  const { orders, buyerProfile } = useYahuud();
  const [methodFilter, setMethodFilter] = useState<string>('Semua');
  const [query, setQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const buyerOrders = orders.filter((o) =>
    o.buyerId ? o.buyerId === 'buyer-1' : o.buyerName === buyerProfile.name
  );
  const filtered = buyerOrders.filter((o) => {
    if (methodFilter !== 'Semua' && o.paymentMethod !== methodFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (
        o.stallName.toLowerCase().includes(q) ||
        o.transactionId.toLowerCase().includes(q) ||
        o.id.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const totalSpent = buyerOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
          Riwayat Transaksi Pembeli
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Catatan pembayaran digital, struk resmi, dan kode Pick-Up dari seluruh Pre-Order kamu.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Total Belanja Kampus</p>
            <p className="text-lg font-extrabold text-slate-900">
              {formatRupiah(totalSpent)}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <Receipt className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Jumlah Transaksi PO</p>
            <p className="text-lg font-extrabold text-slate-900">
              {buyerOrders.length} Transaksi
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Status Verifikasi</p>
            <p className="text-sm font-extrabold text-emerald-700">
              100% Terverifikasi Aman
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari ID transaksi, nomor PO, atau lapak..."
            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          {['Semua', 'QRIS', 'GoPay', 'OVO', 'DANA', 'ShopeePay'].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMethodFilter(m)}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                methodFilter === m
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-[11px] uppercase font-bold text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">ID Transaksi & PO</th>
                <th className="px-4 py-3">Lapak UMKM</th>
                <th className="px-4 py-3">Metode & Ref</th>
                <th className="px-4 py-3">PIN Pick-Up</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3 text-right">Struk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    Tidak ada transaksi yang cocok.
                  </td>
                </tr>
              ) : (
                filtered.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <p className="font-bold text-slate-900 font-mono">
                        {order.transactionId}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {order.id} • {formatDateTimeID(order.createdAt)}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-bold text-slate-800">{order.stallName}</p>
                      <p className="text-[11px] text-slate-500">
                        {order.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold">
                        {order.paymentMethod}
                      </span>
                      <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                        {order.paymentRef}
                      </p>
                    </td>
                    <td className="px-4 py-3 font-extrabold font-mono text-amber-700">
                      {order.pickupPin}
                    </td>
                    <td className="px-4 py-3 font-extrabold text-slate-900">
                      {formatRupiah(order.totalAmount)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 text-xs font-bold cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Lihat Struk</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ReceiptModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
    </div>
  );
};
