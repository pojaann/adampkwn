import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Flame, RotateCcw, Search, Sparkles } from 'lucide-react';
import { useYahuud } from '../context/YahuudContext';
import { CATEGORIES, PICKUP_SLOTS } from '../data/seedData';
import { StallCard } from '../components/marketplace/StallCard';
import { ProductCard } from '../components/marketplace/ProductCard';

type PriceRange = 'all' | 'under15' | '15to30' | 'over30';
type RatingFilter = 'all' | '4.5' | '4.8';

export const ExplorePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { stalls, products, searchQuery, setSearchQuery } = useYahuud();

  const initialCat = searchParams.get('kategori') || 'Semua';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [minRating, setMinRating] = useState<RatingFilter>('all');
  const [pickupSlot, setPickupSlot] = useState<string>('Semua');
  const [onlyBestSeller, setOnlyBestSeller] = useState(false);
  const [onlyOpenPO, setOnlyOpenPO] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'stalls' | 'products'>('all');

  useEffect(() => {
    const paramCat = searchParams.get('kategori');
    if (paramCat) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'Semua') {
      searchParams.delete('kategori');
    } else {
      searchParams.set('kategori', cat);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const resetFilters = () => {
    setSearchQuery('');
    handleSelectCategory('Semua');
    setPriceRange('all');
    setMinRating('all');
    setPickupSlot('Semua');
    setOnlyBestSeller(false);
    setOnlyOpenPO(false);
  };

  const q = searchQuery.trim().toLowerCase();

  const filteredStalls = useMemo(() => {
    return stalls
      .filter((stall) => {
        if (selectedCategory !== 'Semua' && stall.category !== selectedCategory) {
          return false;
        }
        if (onlyOpenPO && !stall.isOpenPO) return false;
        if (minRating === '4.5' && stall.rating < 4.5) return false;
        if (minRating === '4.8' && stall.rating < 4.8) return false;
        if (pickupSlot !== 'Semua' && !stall.pickupSlots.includes(pickupSlot)) {
          return false;
        }
        if (q) {
          const stallProducts = products.filter((p) => p.stallId === stall.id);
          const matchesProduct = stallProducts.some((p) =>
            p.name.toLowerCase().includes(q)
          );
          const matchesStall =
            stall.name.toLowerCase().includes(q) ||
            stall.description.toLowerCase().includes(q) ||
            stall.pickupPoint.toLowerCase().includes(q) ||
            stall.category.toLowerCase().includes(q);
          if (!matchesStall && !matchesProduct) return false;
        }
        return true;
      })
      .sort((a, b) => Number(b.isSponsored) - Number(a.isSponsored));
  }, [stalls, products, selectedCategory, onlyOpenPO, minRating, pickupSlot, q]);

  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      const stall = stalls.find((s) => s.id === prod.stallId);
      if (selectedCategory !== 'Semua' && prod.category !== selectedCategory) {
        return false;
      }
      if (onlyBestSeller && !prod.isBestSeller) return false;
      if (onlyOpenPO && (!stall?.isOpenPO || prod.remainingQuota <= 0)) return false;
      if (priceRange === 'under15' && prod.price >= 15000) return false;
      if (priceRange === '15to30' && (prod.price < 15000 || prod.price > 30000)) {
        return false;
      }
      if (priceRange === 'over30' && prod.price <= 30000) return false;
      if (minRating === '4.5' && (stall?.rating ?? 0) < 4.5) return false;
      if (minRating === '4.8' && (stall?.rating ?? 0) < 4.8) return false;
      if (
        pickupSlot !== 'Semua' &&
        stall &&
        !stall.pickupSlots.includes(pickupSlot)
      ) {
        return false;
      }
      if (q) {
        const matchesProd =
          prod.name.toLowerCase().includes(q) ||
          prod.description.toLowerCase().includes(q) ||
          prod.category.toLowerCase().includes(q) ||
          (stall?.name.toLowerCase().includes(q) ?? false);
        if (!matchesProd) return false;
      }
      return true;
    });
  }, [
    products,
    stalls,
    selectedCategory,
    onlyBestSeller,
    onlyOpenPO,
    priceRange,
    minRating,
    pickupSlot,
    q,
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Jelajah Lapak & Menu Kampus
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Temukan UMKM kampus favorit berdasarkan kategori, harga, rating, dan jadwal pick-up.
          </p>
        </div>

        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-1.5 self-start px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Filter</span>
        </button>
      </div>

      {/* Filter Panel */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-4 shadow-2xs">
        {/* Category Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {['Semua', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleSelectCategory(cat)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-2xs'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Detailed Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
              Rentang Harga Menu
            </label>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as PriceRange)}
              className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500"
            >
              <option value="all">Semua Harga</option>
              <option value="under15">&lt; Rp15.000 (Hemat)</option>
              <option value="15to30">Rp15.000 – Rp30.000</option>
              <option value="over30">&gt; Rp30.000</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
              Rating Minimum
            </label>
            <select
              value={minRating}
              onChange={(e) => setMinRating(e.target.value as RatingFilter)}
              className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500"
            >
              <option value="all">Semua Rating</option>
              <option value="4.5">Bintang 4.5 ke atas</option>
              <option value="4.8">Bintang 4.8 ke atas</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
              Slot Jadwal Pick-Up
            </label>
            <select
              value={pickupSlot}
              onChange={(e) => setPickupSlot(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500"
            >
              <option value="Semua">Semua Jadwal</option>
              {PICKUP_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col justify-end gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setOnlyBestSeller((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  onlyBestSeller
                    ? 'bg-amber-50 border-amber-400 text-amber-800'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Flame className="w-3.5 h-3.5 text-amber-500" />
                Best Seller
              </button>
              <button
                type="button"
                onClick={() => setOnlyOpenPO((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  onlyOpenPO
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Filter className="w-3.5 h-3.5" />
                Sedang Buka PO
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* View Switcher Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        {[
          {
            id: 'all',
            label: `Semua (${filteredStalls.length} Lapak, ${filteredProducts.length} Menu)`,
          },
          { id: 'stalls', label: `Lapak UMKM (${filteredStalls.length})` },
          { id: 'products', label: `Menu Pre-Order (${filteredProducts.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Results */}
      {(activeTab === 'all' || activeTab === 'stalls') && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <span>Daftar Lapak UMKM</span>
              {filteredStalls.some((s) => s.isSponsored) && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                  <Sparkles className="w-3 h-3" /> Termasuk Lapak Bersponsor
                </span>
              )}
            </h2>
          </div>

          {filteredStalls.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
              <Search className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm font-bold text-slate-700">
                Tidak ada lapak yang sesuai filter
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Coba ubah kategori, jadwal pick-up, atau kata kunci pencarianmu.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredStalls.map((stall) => (
                <StallCard key={stall.id} stall={stall} />
              ))}
            </div>
          )}
        </section>
      )}

      {(activeTab === 'all' || activeTab === 'products') && (
        <section className="space-y-3">
          <h2 className="text-base font-extrabold text-slate-900">
            Katalog Menu Pre-Order
          </h2>

          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
              <p className="text-sm font-bold text-slate-700">
                Tidak ada menu yang cocok dengan filter harga/kategori.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
