import React from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Clock,
  Flame,
  MapPin,
  Star,
  Trophy,
} from 'lucide-react';
import { useYahuud } from '../context/YahuudContext';
import { ProductCard } from '../components/marketplace/ProductCard';

export const LeaderboardPage: React.FC = () => {
  const { stalls, products } = useYahuud();

  const rankedStalls = [...stalls].sort((a, b) => {
    const scoreA = a.totalOrders * 0.6 + a.rating * 50 + a.onTimeScore * 2;
    const scoreB = b.totalOrders * 0.6 + b.rating * 50 + b.onTimeScore * 2;
    return scoreB - scoreA;
  });

  const bestSellerProducts = [...products]
    .filter((p) => p.isBestSeller || p.soldCount >= 120)
    .sort((a, b) => b.soldCount - a.soldCount);

  const podiumConfigs = [
    {
      rank: 'Peringkat #1 • Emas',
      border: 'border-amber-400',
      bg: 'bg-gradient-to-br from-amber-50 via-white to-yellow-50',
      badge: 'bg-amber-400 text-amber-950',
    },
    {
      rank: 'Peringkat #2 • Perak',
      border: 'border-slate-300',
      bg: 'bg-gradient-to-br from-slate-100 via-white to-slate-50',
      badge: 'bg-slate-300 text-slate-900',
    },
    {
      rank: 'Peringkat #3 • Perunggu',
      border: 'border-orange-300',
      bg: 'bg-gradient-to-br from-orange-50 via-white to-amber-50/40',
      badge: 'bg-orange-300 text-orange-950',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold border border-amber-400/30">
            <Trophy className="w-3.5 h-3.5" />
            <span>Pembaruan Mingguan Kampus</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold">
            Leaderboard UMKM & Best Seller Kampus
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Apresiasi untuk UMKM sekitar kampus dengan jumlah Pre-Order selesai terbanyak, rating tertinggi, dan ketepatan waktu pick-up terbaik.
          </p>
        </div>
      </div>

      {/* Top 3 Podium */}
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
          3 Besar Top Lapak Kampus Minggu Ini
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rankedStalls.slice(0, 3).map((stall, idx) => {
            const cfg = podiumConfigs[idx];
            return (
              <Link
                key={stall.id}
                to={`/lapak/${stall.id}`}
                className={`rounded-2xl border-2 ${cfg.border} ${cfg.bg} p-5 hover:shadow-lg transition-all flex flex-col justify-between gap-4`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold ${cfg.badge}`}
                    >
                      <Award className="w-3.5 h-3.5" />
                      {cfg.rank}
                    </span>
                    <span className="text-3xl">{stall.bannerEmoji}</span>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-base font-extrabold text-slate-900">
                        {stall.name}
                      </h3>
                      {stall.isVerified && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {stall.category} • Pemilik: {stall.ownerName}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-200/70 text-center">
                  <div className="bg-white/80 rounded-xl p-2 border border-slate-100">
                    <p className="text-[10px] text-slate-500 font-semibold">PO Selesai</p>
                    <p className="text-sm font-extrabold text-slate-900">
                      {stall.totalOrders}
                    </p>
                  </div>
                  <div className="bg-white/80 rounded-xl p-2 border border-slate-100">
                    <p className="text-[10px] text-slate-500 font-semibold">Rating</p>
                    <p className="text-sm font-extrabold text-amber-600 inline-flex items-center gap-0.5">
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      {stall.rating.toFixed(1)}
                    </p>
                  </div>
                  <div className="bg-white/80 rounded-xl p-2 border border-slate-100">
                    <p className="text-[10px] text-slate-500 font-semibold">Tepat Waktu</p>
                    <p className="text-sm font-extrabold text-emerald-700">
                      {stall.onTimeScore}%
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Full Ranking Table */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-base font-extrabold text-slate-900">
            Peringkat Lengkap Lapak UMKM Kampus
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-[11px] uppercase text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Peringkat</th>
                <th className="px-4 py-3">Nama Lapak</th>
                <th className="px-4 py-3">Titik Pick-Up</th>
                <th className="px-4 py-3">PO Selesai</th>
                <th className="px-4 py-3">Skor Tepat Waktu</th>
                <th className="px-4 py-3">Rating</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rankedStalls.map((stall, idx) => (
                <tr key={stall.id} className="hover:bg-slate-50/80">
                  <td className="px-4 py-3 font-extrabold text-slate-800">
                    #{idx + 1}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">{stall.bannerEmoji}</span>
                      <div>
                        <p className="font-bold text-slate-900">{stall.name}</p>
                        <p className="text-[11px] text-slate-500">{stall.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      {stall.pickupPoint}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-bold text-slate-900">
                    {stall.totalOrders} PO
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                      <Clock className="w-3 h-3" />
                      {stall.onTimeScore}%
                    </span>
                  </td>
                  <td className="px-4 py-3 font-bold text-slate-900">
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      {stall.rating.toFixed(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      to={`/lapak/${stall.id}`}
                      className="inline-flex px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                    >
                      Kunjungi
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Best Seller Menu Section */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-amber-500 fill-amber-500" />
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              Menu Best Seller Terlaris
            </h2>
            <p className="text-xs text-slate-500">
              Menu dengan volume pre-order tertinggi di seluruh lapak kampus
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {bestSellerProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};
