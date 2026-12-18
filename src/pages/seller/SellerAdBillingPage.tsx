import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  CreditCard,
  FileText,
  Megaphone,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useYahuud } from '../../context/YahuudContext';
import { AD_PACKAGES } from '../../data/seedData';
import { AdInvoice, AdPackage, PaymentMethod } from '../../types';
import { formatDateTimeID, formatRupiah } from '../../utils/format';
import { PaymentModal } from '../../components/common/PaymentModal';

export const SellerAdBillingPage: React.FC = () => {
  const {
    sellerStall,
    adInvoices,
    createAdInvoice,
    payAdInvoice,
    setRole,
  } = useYahuud();

  const [payingInvoice, setPayingInvoice] = useState<AdInvoice | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<AdPackage>(AD_PACKAGES[1]);

  const stallInvoices = adInvoices.filter((inv) => inv.stallId === sellerStall.id);
  const unpaidInvoices = stallInvoices.filter(
    (inv) => inv.status === 'Menunggu Pembayaran'
  );

  const handleCreateAndPay = (pkg: AdPackage) => {
    const newInv = createAdInvoice(pkg);
    setPayingInvoice(newInv);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Pusat Iklan & Billing Layanan Yahuud
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Promosikan lapak di slot "Lapak Unggulan (Iklan)" dengan tagihan resmi ke penyedia layanan Yahuud.
          </p>
        </div>

        <Link
          to="/"
          onClick={() => setRole('buyer')}
          className="inline-flex items-center gap-1.5 self-start px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-xs font-bold text-emerald-800"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Lihat Slot Iklan di Beranda Pembeli</span>
        </Link>
      </div>

      {/* Current Sponsorship Status Banner */}
      <div
        className={`rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          sellerStall.isSponsored
            ? 'bg-gradient-to-r from-amber-50 via-white to-emerald-50 border-amber-300'
            : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex items-start gap-3.5">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
              sellerStall.isSponsored
                ? 'bg-amber-500 text-white'
                : 'bg-slate-100 text-slate-500'
            }`}
          >
            <Megaphone className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base font-extrabold text-slate-900">
                Status Promosi: {sellerStall.name}
              </h2>
              {sellerStall.isSponsored ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                  <Sparkles className="w-3.5 h-3.5" /> Aktif • Bersponsor
                </span>
              ) : (
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  Belum Beriklan
                </span>
              )}
            </div>
            {sellerStall.isSponsored ? (
              <p className="text-xs text-slate-600 mt-1">
                Paket Aktif: <strong>{sellerStall.sponsoredPackageName}</strong> •
                Aktif hingga{' '}
                <strong>
                  {sellerStall.sponsoredUntil
                    ? formatDateTimeID(sellerStall.sponsoredUntil)
                    : '-'}
                </strong>
                . Lapak kamu tampil di Beranda Pembeli!
              </p>
            ) : (
              <p className="text-xs text-slate-500 mt-1">
                Pilih paket iklan di bawah, terbitkan invoice tagihan, dan bayar untuk langsung mengaktifkan badge "Bersponsor".
              </p>
            )}
          </div>
        </div>

        {sellerStall.isSponsored && (
          <div className="grid grid-cols-2 gap-2 shrink-0">
            <div className="bg-white rounded-xl border border-amber-200 px-3 py-2 text-center">
              <p className="text-[10px] font-bold text-slate-500 uppercase">Tayangan</p>
              <p className="text-sm font-extrabold text-slate-900">1.240+</p>
            </div>
            <div className="bg-white rounded-xl border border-amber-200 px-3 py-2 text-center">
              <p className="text-[10px] font-bold text-slate-500 uppercase">Klik Lapak</p>
              <p className="text-sm font-extrabold text-emerald-700">186</p>
            </div>
          </div>
        )}
      </div>

      {/* Unpaid Invoices Alert */}
      {unpaidInvoices.length > 0 && (
        <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 space-y-3">
          <div className="flex items-center gap-2 text-rose-800 text-sm font-extrabold">
            <FileText className="w-4 h-4" />
            <span>Tagihan Menunggu Pembayaran ({unpaidInvoices.length})</span>
          </div>
          <div className="space-y-2">
            {unpaidInvoices.map((inv) => (
              <div
                key={inv.id}
                className="bg-white rounded-xl border border-rose-200 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <p className="text-xs font-extrabold text-slate-900 font-mono">
                    {inv.invoiceNumber} — {inv.packageName}
                  </p>
                  <p className="text-xs text-slate-500">
                    Total Tagihan:{' '}
                    <strong className="text-rose-700">{formatRupiah(inv.amount)}</strong> •
                    Penyedia Layanan: PT Yahuud Digital Nusantara
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPayingInvoice(inv)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer self-start sm:self-center"
                >
                  Bayar Tagihan Iklan
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Package Selection */}
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
          Pilih Paket Billing Iklan Kampus
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {AD_PACKAGES.map((pkg) => {
            const isSelected = selectedPackage.id === pkg.id;
            return (
              <div
                key={pkg.id}
                onClick={() => setSelectedPackage(pkg)}
                className={`rounded-2xl border-2 p-5 transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-50/40 shadow-md'
                    : pkg.popular
                    ? 'border-amber-300 bg-white hover:border-amber-400'
                    : 'border-slate-200 bg-white hover:border-emerald-300'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                        pkg.popular
                          ? 'bg-amber-400 text-amber-950'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {pkg.badgeLabel}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      Durasi {pkg.durationLabel}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {pkg.name}
                    </h3>
                    <p className="text-2xl font-extrabold text-emerald-700 mt-1">
                      {formatRupiah(pkg.price)}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-2 border-t border-slate-100">
                    {pkg.benefits.map((b, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-slate-600"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 pt-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCreateAndPay(pkg);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Buat Tagihan & Bayar</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      createAdInvoice(pkg);
                    }}
                    className="w-full px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer"
                  >
                    Terbitkan Invoice Saja
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Billing & Invoice History */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Riwayat Tagihan Billing ke Penyedia Layanan (Yahuud)
            </h2>
            <p className="text-xs text-slate-500">
              Semua tagihan lunas otomatis tercatat sebagai pengeluaran iklan di Buku Kas.
            </p>
          </div>
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-[11px] uppercase font-bold text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">No. Invoice</th>
                <th className="px-4 py-3">Paket Iklan</th>
                <th className="px-4 py-3">Tanggal Terbit</th>
                <th className="px-4 py-3">Nominal</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stallInvoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-extrabold font-mono text-slate-900">
                    {inv.invoiceNumber}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-bold text-slate-800">{inv.packageName}</p>
                    <p className="text-[11px] text-slate-500">
                      Durasi {inv.durationDays} hari
                    </p>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    {formatDateTimeID(inv.createdAt)}
                  </td>
                  <td className="px-4 py-3 font-extrabold text-slate-900">
                    {formatRupiah(inv.amount)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                        inv.status === 'Lunas'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {inv.status === 'Menunggu Pembayaran' ? (
                      <button
                        type="button"
                        onClick={() => setPayingInvoice(inv)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                      >
                        Bayar Tagihan
                      </button>
                    ) : (
                      <span className="text-[11px] font-mono text-slate-500">
                        {inv.paymentMethod} • {inv.paymentRef}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <PaymentModal
        isOpen={Boolean(payingInvoice)}
        onClose={() => setPayingInvoice(null)}
        title="Pembayaran Tagihan Iklan"
        subtitle={
          payingInvoice
            ? `${payingInvoice.invoiceNumber} • ${payingInvoice.packageName}`
            : ''
        }
        amount={payingInvoice?.amount ?? 0}
        recipientName="PT Yahuud Digital Nusantara (Penyedia Layanan)"
        onConfirmPayment={(method: PaymentMethod, paymentRef: string) => {
          if (payingInvoice) {
            payAdInvoice(payingInvoice.id, method, paymentRef);
          }
          setPayingInvoice(null);
        }}
      />
    </div>
  );
};
