import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Power, RefreshCw, Save, ShoppingBag, Store } from 'lucide-react';
import { useYahuud } from '../../context/YahuudContext';
import { CATEGORIES, PICKUP_SLOTS } from '../../data/seedData';
import { CategoryName } from '../../types';

export const SellerProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { sellerStall, updateSellerStall, toggleSellerOpenPO, setRole } =
    useYahuud();

  const [form, setForm] = useState({
    name: sellerStall.name,
    ownerName: sellerStall.ownerName,
    category: sellerStall.category,
    description: sellerStall.description,
    pickupPoint: sellerStall.pickupPoint,
    whatsappNumber: sellerStall.whatsappNumber,
    operationalHours: sellerStall.operationalHours,
    pickupSlots: sellerStall.pickupSlots,
  });

  const toggleSlot = (slot: string) => {
    setForm((prev) => {
      const exists = prev.pickupSlots.includes(slot);
      const next = exists
        ? prev.pickupSlots.filter((s) => s !== slot)
        : [...prev.pickupSlots, slot];
      return { ...prev, pickupSlots: next.length > 0 ? next : [slot] };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSellerStall(form);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Profil Usaha & Pengaturan Lapak
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Atur informasi UMKM, titik pick-up kampus, jadwal slot PO, dan status operasional lapak.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleSellerOpenPO}
          className={`inline-flex items-center gap-2 self-start px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
            sellerStall.isOpenPO
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
              : 'bg-rose-600 hover:bg-rose-700 text-white'
          }`}
        >
          <Power className="w-4 h-4" />
          <span>{sellerStall.isOpenPO ? 'Status: Buka Pre-Order' : 'Status: Tutup'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-2xs"
        >
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 border border-amber-200 flex items-center justify-center text-3xl">
              {sellerStall.bannerEmoji}
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                {sellerStall.name}
              </h2>
              <p className="text-xs text-slate-500">
                UMKM Terverifikasi Kampus • Rating {sellerStall.rating.toFixed(1)} ({sellerStall.totalOrders} PO)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Nama Lapak UMKM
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
                Nama Pemilik
              </label>
              <input
                type="text"
                required
                value={form.ownerName}
                onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Kategori Utama
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as CategoryName })
                }
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Nomor WhatsApp Usaha (62...)
              </label>
              <input
                type="text"
                required
                value={form.whatsappNumber}
                onChange={(e) =>
                  setForm({ ...form, whatsappNumber: e.target.value })
                }
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Titik Pick-Up Kampus
              </label>
              <input
                type="text"
                required
                value={form.pickupPoint}
                onChange={(e) => setForm({ ...form, pickupPoint: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Jam Operasional
              </label>
              <input
                type="text"
                required
                value={form.operationalHours}
                onChange={(e) =>
                  setForm({ ...form, operationalHours: e.target.value })
                }
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Deskripsi Usaha
            </label>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              Slot Jadwal Pick-Up Aktif
            </label>
            <div className="flex flex-wrap gap-2">
              {PICKUP_SLOTS.map((slot) => {
                const active = form.pickupSlots.includes(slot);
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => toggleSlot(slot)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                      active
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Profil Usaha</span>
            </button>
          </div>
        </form>

        {/* Role Switcher Card */}
        <div className="space-y-4">
          <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  Ingin Berbelanja di Kampus?
                </h3>
                <p className="text-xs text-slate-500">Beralih ke Mode Pembeli</p>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Kembali ke Mode Pembeli untuk memesan makanan, minuman, atau melihat posisi iklan lapak kamu di halaman Beranda.
            </p>
            <button
              type="button"
              onClick={() => {
                setRole('buyer');
                navigate('/');
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Beralih ke Mode Pembeli</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
            <div className="flex items-center gap-2 text-slate-800 font-bold text-xs">
              <Store className="w-4 h-4 text-emerald-600" />
              <span>Etalase Publik Lapak</span>
            </div>
            <p className="text-xs text-slate-500">
              Tinjau tampilan profil & katalog yang dilihat oleh mahasiswa.
            </p>
            <button
              type="button"
              onClick={() => navigate(`/lapak/${sellerStall.id}`)}
              className="w-full px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
            >
              Buka /lapak/{sellerStall.id}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
