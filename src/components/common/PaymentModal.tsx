import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { PaymentMethod } from '../../types';
import { formatRupiah } from '../../utils/format';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  amount: number;
  recipientName: string;
  onConfirmPayment: (method: PaymentMethod, paymentRef: string) => void;
}

const EWALLET_OPTIONS: { id: PaymentMethod; label: string; color: string }[] = [
  { id: 'GoPay', label: 'GoPay', color: 'bg-sky-50 text-sky-700 border-sky-200' },
  { id: 'OVO', label: 'OVO', color: 'bg-purple-50 text-purple-700 border-purple-200' },
  { id: 'DANA', label: 'DANA', color: 'bg-blue-50 text-blue-700 border-blue-200' },
  {
    id: 'ShopeePay',
    label: 'ShopeePay',
    color: 'bg-orange-50 text-orange-700 border-orange-200',
  },
];

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  amount,
  recipientName,
  onConfirmPayment,
}) => {
  const [channel, setChannel] = useState<'qris' | 'ewallet'>('qris');
  const [ewallet, setEwallet] = useState<PaymentMethod>('GoPay');
  const [walletPhone, setWalletPhone] = useState('081298765432');
  const [paymentRef, setPaymentRef] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setPaymentRef(`REF-${Math.floor(100000 + Math.random() * 900000)}`);
      setIsVerifying(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const selectedMethod: PaymentMethod = channel === 'qris' ? 'QRIS' : ewallet;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanRef =
      paymentRef.trim() || `${selectedMethod}-${Math.floor(100000 + Math.random() * 900000)}`;
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      onConfirmPayment(selectedMethod, cleanRef);
    }, 650);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-[2px]">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">{title}</h3>
              <p className="text-xs text-slate-500">{subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pembayaran"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          {/* Amount Summary */}
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-emerald-800">Total Pembayaran</p>
              <p className="text-xs text-emerald-700 mt-0.5">Penerima: {recipientName}</p>
            </div>
            <p className="text-2xl font-extrabold text-emerald-700">
              {formatRupiah(amount)}
            </p>
          </div>

          {/* Payment Method Tabs */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Pilih Metode Pembayaran Digital
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setChannel('qris')}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                  channel === 'qris'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-500/20'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <QrCode className="w-4 h-4" />
                <span>QRIS Nasional</span>
              </button>
              <button
                type="button"
                onClick={() => setChannel('ewallet')}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                  channel === 'ewallet'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-500/20'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span>E-Wallet Instan</span>
              </button>
            </div>
          </div>

          {/* Channel Content */}
          {channel === 'qris' ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 flex flex-col items-center text-center">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-2">
                <span className="px-2 py-0.5 rounded bg-slate-900 text-white text-[10px]">
                  QRIS
                </span>
                <span>Scan via BCA / Mandiri / GoPay / DANA / OVO</span>
              </div>

              {/* Mock Scannable SVG QR Code */}
              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs my-1">
                <svg
                  viewBox="0 0 120 120"
                  className="w-36 h-36 text-slate-900"
                  aria-label="Kode QRIS Pembayaran Yahuud"
                >
                  <rect width="120" height="120" fill="#ffffff" />
                  {/* Top-left finder */}
                  <rect x="8" y="8" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="17" y="17" width="14" height="14" fill="currentColor" />
                  {/* Top-right finder */}
                  <rect x="80" y="8" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="89" y="17" width="14" height="14" fill="currentColor" />
                  {/* Bottom-left finder */}
                  <rect x="8" y="80" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="17" y="89" width="14" height="14" fill="currentColor" />
                  {/* Data modules */}
                  <rect x="48" y="10" width="6" height="6" fill="currentColor" />
                  <rect x="60" y="10" width="6" height="6" fill="currentColor" />
                  <rect x="48" y="22" width="12" height="6" fill="currentColor" />
                  <rect x="66" y="22" width="6" height="12" fill="currentColor" />
                  <rect x="48" y="34" width="6" height="6" fill="currentColor" />
                  <rect x="10" y="48" width="12" height="6" fill="currentColor" />
                  <rect x="28" y="48" width="6" height="12" fill="currentColor" />
                  <rect x="48" y="48" width="24" height="24" rx="4" fill="#059669" />
                  <text x="60" y="63" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">
                    YHD
                  </text>
                  <rect x="80" y="48" width="12" height="6" fill="currentColor" />
                  <rect x="98" y="48" width="12" height="6" fill="currentColor" />
                  <rect x="14" y="64" width="6" height="6" fill="currentColor" />
                  <rect x="80" y="62" width="6" height="12" fill="currentColor" />
                  <rect x="94" y="66" width="16" height="6" fill="currentColor" />
                  <rect x="48" y="80" width="6" height="12" fill="currentColor" />
                  <rect x="62" y="80" width="12" height="6" fill="currentColor" />
                  <rect x="80" y="82" width="12" height="12" fill="currentColor" />
                  <rect x="98" y="82" width="12" height="6" fill="currentColor" />
                  <rect x="48" y="100" width="18" height="10" fill="currentColor" />
                  <rect x="74" y="100" width="10" height="10" fill="currentColor" />
                  <rect x="92" y="96" width="18" height="14" fill="currentColor" />
                </svg>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                NMID: ID1026008941203 • Yahuud Digital Campus
              </p>
            </div>
          ) : (
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {EWALLET_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEwallet(opt.id)}
                    className={`py-2 px-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      ewallet === opt.id
                        ? `${opt.color} ring-2 ring-emerald-500/30`
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nomor HP Terdaftar ({ewallet})
                </label>
                <input
                  type="tel"
                  value={walletPhone}
                  onChange={(e) => setWalletPhone(e.target.value)}
                  placeholder="0812xxxxxxxx"
                  required
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
          )}

          {/* Input Bukti Pembayaran */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-slate-700">
                Input Bukti / Kode Referensi Pembayaran
              </label>
              <button
                type="button"
                onClick={() =>
                  setPaymentRef(
                    `${selectedMethod}-${Math.floor(100000 + Math.random() * 900000)}`
                  )
                }
                className="text-[11px] font-semibold text-emerald-600 hover:text-emerald-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3 h-3" /> Isi Otomatis
              </button>
            </div>
            <input
              type="text"
              value={paymentRef}
              onChange={(e) => setPaymentRef(e.target.value)}
              placeholder="Contoh: QRIS-9918274 atau No. Referensi E-Wallet"
              required
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500 font-mono"
            />
            <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              Sistem Yahuud memverifikasi referensi pembayaran secara otomatis & mencatat ke Buku Kas.
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isVerifying}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white text-sm font-bold shadow-sm shadow-emerald-600/20 transition-all cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {isVerifying
                  ? 'Memverifikasi Pembayaran...'
                  : 'Verifikasi & Bayar Sekarang'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
