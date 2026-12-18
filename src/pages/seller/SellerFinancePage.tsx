import React, { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Megaphone,
  Search,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { useYahuud } from '../../context/YahuudContext';
import { formatDateTimeID, formatRupiah } from '../../utils/format';

export const SellerFinancePage: React.FC = () => {
  const { sellerStall, transactions, showToast } = useYahuud();
  const [typeFilter, setTypeFilter] = useState<'Semua' | 'Penjualan PO' | 'Biaya Iklan'>(
    'Semua'
  );
  const [query, setQuery] = useState('');

  const stallTx = transactions.filter((t) => t.stallId === sellerStall.id);
  const grossRevenue = stallTx
    .filter((t) => t.type === 'Penjualan PO')
    .reduce((sum, t) => sum + t.amount, 0);
  const adExpenses = stallTx
    .filter((t) => t.type === 'Biaya Iklan')
    .reduce((sum, t) => sum + t.amount, 0);
  const netIncome = grossRevenue - adExpenses;

  const filtered = stallTx.filter((t) => {
    if (typeFilter !== 'Semua' && t.type !== typeFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (
        t.id.toLowerCase().includes(q) ||
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.paymentRef.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleExportCSV = () => {
    const header = ['ID Transaksi', 'Jenis', 'Judul', 'Keterangan', 'Metode', 'Referensi', 'Nominal (Rp)', 'Waktu'];
    const rows = filtered.map((t) => [
      t.id,
      t.type,
      `"${t.title.replace(/"/g, '""')}"`,
      `"${t.description.replace(/"/g, '""')}"`,
      t.paymentMethod,
      t.paymentRef,
      t.type === 'Biaya Iklan' ? -t.amount : t.amount,
      formatDateTimeID(t.createdAt),
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `buku-kas-${sellerStall.id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Laporan Buku Kas berhasil diunduh (CSV)');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Buku Kas & Pencatatan Transaksi
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Rekapitulasi otomatis setiap penjualan Pre-Order masuk dan pengeluaran tagihan iklan {sellerStall.name}.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCSV}
          className="inline-flex items-center gap-2 self-start px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
        >
          <Download className="w-4 h-4 text-emerald-600" />
          <span>Ekspor CSV Buku Kas</span>
        </button>
      </div>

      {/* Financial Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">
              Pendapatan Kotor (PO)
            </span>
            <TrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-700">
            {formatRupiah(grossRevenue)}
          </p>
          <p className="text-xs text-slate-500">
            {stallTx.filter((t) => t.type === 'Penjualan PO').length} transaksi penjualan
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">
              Biaya Iklan (Billing Yahuud)
            </span>
            <Megaphone className="w-5 h-5 text-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-rose-600">
            -{formatRupiah(adExpenses)}
          </p>
          <p className="text-xs text-slate-500">
            {stallTx.filter((t) => t.type === 'Biaya Iklan').length} pembayaran iklan lunas
          </p>
        </div>

        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-2xl p-5 space-y-1.5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-100 uppercase">
              Pendapatan Bersih
            </span>
            <Wallet className="w-5 h-5 text-amber-300" />
          </div>
          <p className="text-2xl font-extrabold">{formatRupiah(netIncome)}</p>
          <p className="text-xs text-emerald-100">
            Saldo kas bersih siap ditarik ke rekening UMKM
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari ID transaksi, nama pembeli, atau invoice..."
            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
          />
        </div>

        <div className="flex items-center gap-2">
          {(['Semua', 'Penjualan PO', 'Biaya Iklan'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                typeFilter === t
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Ledger Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-[11px] uppercase font-bold text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">ID & Waktu</th>
                <th className="px-4 py-3">Kategori</th>
                <th className="px-4 py-3">Keterangan Transaksi</th>
                <th className="px-4 py-3">Metode & Ref</th>
                <th className="px-4 py-3 text-right">Nominal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    Tidak ada catatan transaksi yang sesuai filter.
                  </td>
                </tr>
              ) : (
                filtered.map((tx) => {
                  const isExpense = tx.type === 'Biaya Iklan';
                  return (
                    <tr key={tx.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3">
                        <p className="font-bold font-mono text-slate-900">{tx.id}</p>
                        <p className="text-[11px] text-slate-500">
                          {formatDateTimeID(tx.createdAt)}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            isExpense
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {isExpense ? (
                            <ArrowUpRight className="w-3 h-3" />
                          ) : (
                            <ArrowDownRight className="w-3 h-3" />
                          )}
                          {tx.type}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-bold text-slate-800">{tx.title}</p>
                        <p className="text-[11px] text-slate-500">{tx.description}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs font-bold text-slate-700">
                          {tx.paymentMethod}
                        </span>
                        <p className="text-[11px] font-mono text-slate-500">
                          {tx.paymentRef}
                        </p>
                      </td>
                      <td
                        className={`px-4 py-3 text-right font-extrabold ${
                          isExpense ? 'text-rose-600' : 'text-emerald-700'
                        }`}
                      >
                        {isExpense ? '-' : '+'}
                        {formatRupiah(tx.amount)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
