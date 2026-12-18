import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bookmark,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldCheck,
  Store,
  User,
} from 'lucide-react';
import { useYahuud } from '../context/YahuudContext';
import { FACULTY_OPTIONS } from '../data/seedData';
import { StallCard } from '../components/marketplace/StallCard';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    buyerProfile,
    updateBuyerProfile,
    stalls,
    orders,
    setRole,
    resetDemoData,
  } = useYahuud();

  const [form, setForm] = useState({
    name: buyerProfile.name,
    nim: buyerProfile.nim,
    email: buyerProfile.email,
    phone: buyerProfile.phone,
    faculty: buyerProfile.faculty,
    defaultPickupPreference: buyerProfile.defaultPickupPreference,
  });

  const savedStalls = stalls.filter((s) =>
    buyerProfile.savedStallIds.includes(s.id)
  );
  const myOrdersCount = orders.filter((o) =>
    o.buyerId ? o.buyerId === 'buyer-1' : o.buyerName === buyerProfile.name
  ).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateBuyerProfile(form);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Profil Akun Pembeli
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Kelola identitas mahasiswa, preferensi titik pick-up kampus, dan lapak tersimpan.
          </p>
        </div>

        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex items-center gap-1.5 self-start px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 text-xs font-bold text-slate-600 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Data Demo</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-2xs"
        >
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-lg font-extrabold">
              {buyerProfile.avatarInitials}
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                {buyerProfile.name}
              </h2>
              <p className="text-xs text-slate-500">
                NIM {buyerProfile.nim} • {buyerProfile.faculty} • {myOrdersCount} Total PO
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Nama Lengkap
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                NIM / ID Kampus
              </label>
              <input
                type="text"
                required
                value={form.nim}
                onChange={(e) => setForm({ ...form, nim: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email Mahasiswa
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                No. WhatsApp Aktif
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Fakultas / Unit
              </label>
              <select
                value={form.faculty}
                onChange={(e) => setForm({ ...form, faculty: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
              >
                {FACULTY_OPTIONS.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Preferensi Titik Pick-Up Utama
              </label>
              <input
                type="text"
                required
                value={form.defaultPickupPreference}
                onChange={(e) =>
                  setForm({ ...form, defaultPickupPreference: e.target.value })
                }
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Perubahan Profil</span>
            </button>
          </div>
        </form>

        {/* Role Switcher Card */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-amber-50 via-white to-emerald-50 rounded-2xl border border-amber-200 p-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  Punya Usaha di Sekitar Kampus?
                </h3>
                <p className="text-xs text-slate-500">Sistem Akun Ganda Yahuud</p>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Beralih kapan saja ke <strong>Akun Pengusaha (Penjual)</strong> untuk mengelola katalog menu, terima pesanan PO, pantau Buku Kas, dan pasang iklan berbasis billing.
            </p>
            <button
              type="button"
              onClick={() => {
                setRole('seller');
                navigate('/penjual');
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold shadow-xs cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Beralih ke Akun Penjual</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
            <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs">
              <ShieldCheck className="w-4 h-4" />
              <span>Keamanan Akun Mahasiswa</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Semua pesanan dan riwayat transaksi tersimpan aman dan terhubung langsung dengan titik pick-up terverifikasi di area kampus.
            </p>
            <div className="pt-1 flex items-center gap-2 text-xs text-slate-600">
              <User className="w-3.5 h-3.5 text-slate-400" />
              <span>Status: Pembeli Terverifikasi</span>
            </div>
          </div>
        </div>
      </div>

      {/* Saved Stalls */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Bookmark className="w-5 h-5 text-emerald-600 fill-emerald-600" />
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            Lapak Tersimpan ({savedStalls.length})
          </h2>
        </div>

        {savedStalls.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center text-xs text-slate-500">
            Belum ada lapak yang disimpan. Tekan ikon simpan pada kartu lapak favoritmu!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedStalls.map((stall) => (
              <StallCard key={stall.id} stall={stall} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
