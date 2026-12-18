import React, { useState } from 'react';
import { Edit3, Flame, Plus, Trash2, X } from 'lucide-react';
import { useYahuud } from '../../context/YahuudContext';
import { CATEGORIES } from '../../data/seedData';
import { CategoryName, Product } from '../../types';
import { formatRupiah } from '../../utils/format';

const EMOJI_PRESETS = ['🍗', '🌶️', '🍛', '☕', '🧋', '🥟', '🍜', '🥪', '🖨️', '📐'];

export const SellerCatalogPage: React.FC = () => {
  const { sellerStall, products, addProduct, updateProduct, deleteProduct } =
    useYahuud();
  const stallProducts = products.filter((p) => p.stallId === sellerStall.id);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [form, setForm] = useState({
    name: '',
    description: '',
    price: 15000,
    category: sellerStall.category as CategoryName,
    dailyQuota: 30,
    remainingQuota: 30,
    prepTimeMinutes: 15,
    emoji: '🍗',
    isAvailable: true,
  });

  const openCreateModal = () => {
    setEditingProduct(null);
    setForm({
      name: '',
      description: '',
      price: 15000,
      category: sellerStall.category,
      dailyQuota: 30,
      remainingQuota: 30,
      prepTimeMinutes: 15,
      emoji: '🍗',
      isAvailable: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (prod: Product) => {
    setEditingProduct(prod);
    setForm({
      name: prod.name,
      description: prod.description,
      price: prod.price,
      category: prod.category,
      dailyQuota: prod.dailyQuota,
      remainingQuota: prod.remainingQuota,
      prepTimeMinutes: prod.prepTimeMinutes,
      emoji: prod.emoji,
      isAvailable: prod.isAvailable,
    });
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct(editingProduct.id, {
        ...form,
        remainingQuota: Math.min(form.remainingQuota, form.dailyQuota),
      });
    } else {
      addProduct({
        ...form,
        remainingQuota: Math.min(form.remainingQuota, form.dailyQuota),
        imageBg: 'bg-emerald-50',
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Kelola Katalog Produk ({stallProducts.length} Menu)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Tambah menu baru, atur harga mahasiswa, serta perbarui kuota Pre-Order harian.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 self-start px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Menu Baru</span>
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stallProducts.map((prod) => (
          <div
            key={prod.id}
            className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between gap-3 shadow-2xs"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span
                    className={`w-12 h-12 rounded-2xl ${prod.imageBg} border border-slate-200 flex items-center justify-center text-2xl shrink-0`}
                  >
                    {prod.emoji}
                  </span>
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {prod.isBestSeller && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                          <Flame className="w-3 h-3" /> Best Seller
                        </span>
                      )}
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          prod.isAvailable
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {prod.isAvailable ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-900 mt-1">
                      {prod.name}
                    </h3>
                    <p className="text-sm font-extrabold text-emerald-700">
                      {formatRupiah(prod.price)}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-500 mt-2.5 line-clamp-2">
                {prod.description}
              </p>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">
                  Sisa Kuota PO:{' '}
                  <strong className="text-slate-900">
                    {prod.remainingQuota}/{prod.dailyQuota}
                  </strong>
                </span>
                <span className="text-slate-500">
                  Terjual: <strong>{prod.soldCount}</strong>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditModal(prod)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Menu</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateProduct(prod.id, { isAvailable: !prod.isAvailable })
                  }
                  className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  {prod.isAvailable ? 'Nonaktifkan' : 'Aktifkan'}
                </button>
                <button
                  type="button"
                  onClick={() => deleteProduct(prod.id)}
                  aria-label={`Hapus ${prod.name}`}
                  className="p-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-[2px]">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg max-h-[92vh] overflow-y-auto">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-base font-extrabold text-slate-900">
                {editingProduct ? 'Edit Menu Pre-Order' : 'Tambah Menu Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Pilih Ikon Menu
                </label>
                <div className="flex flex-wrap gap-2">
                  {EMOJI_PRESETS.map((em) => (
                    <button
                      key={em}
                      type="button"
                      onClick={() => setForm({ ...form, emoji: em })}
                      className={`w-9 h-9 rounded-xl border text-lg flex items-center justify-center cursor-pointer ${
                        form.emoji === em
                          ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      {em}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nama Menu
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Contoh: Ayam Geprek Telur Asin"
                  className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Harga (Rp)
                  </label>
                  <input
                    type="number"
                    min={1000}
                    step={500}
                    required
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Kategori
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value as CategoryName })
                    }
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Kuota Harian
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={form.dailyQuota}
                    onChange={(e) =>
                      setForm({ ...form, dailyQuota: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Sisa Kuota
                  </label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={form.remainingQuota}
                    onChange={(e) =>
                      setForm({ ...form, remainingQuota: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Siap (Menit)
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={form.prepTimeMinutes}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        prepTimeMinutes: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Deskripsi Singkat
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Jelaskan isi porsi, level pedas, atau bonus minuman..."
                  className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  {editingProduct ? 'Simpan Perubahan' : 'Tambahkan Menu'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
