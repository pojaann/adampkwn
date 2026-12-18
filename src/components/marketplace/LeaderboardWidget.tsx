import React from 'react';
import { Link } from 'react-router-dom';
import { Award, ChevronRight, Clock, Star, Trophy } from 'lucide-react';
import { useYahuud } from '../../context/YahuudContext';

interface LeaderboardWidgetProps {
  limit?: number;
}

export const LeaderboardWidget: React.FC<LeaderboardWidgetProps> = ({ limit = 3 }) => {
  const { stalls } = useYahuud();

  const rankedStalls = [...stalls]
    .sort((a, b) => {
      const scoreA = a.totalOrders * 0.6 + a.rating * 50 + a.onTimeScore * 2;
      const scoreB = b.totalOrders * 0.6 + b.rating * 50 + b.onTimeScore * 2;
      return scoreB - scoreA;
    })
    .slice(0, limit);

  const medalStyles = [
    {
      badge: 'bg-amber-400 text-amber-950 border-amber-500',
      label: 'Emas #1',
    },
    {
      badge: 'bg-slate-300 text-slate-800 border-slate-400',
      label: 'Perak #2',
    },
    {
      badge: 'bg-orange-300 text-orange-950 border-orange-400',
      label: 'Perunggu #3',
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
              Top Lapak Kampus Minggu Ini
            </h3>
            <p className="text-xs text-slate-500">
              Berdasarkan PO selesai, rating, & ketepatan waktu
            </p>
          </div>
        </div>
        <Link
          to="/leaderboard"
          className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 shrink-0"
        >
          <span>Lihat Semua</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="space-y-2.5">
        {rankedStalls.map((stall, idx) => {
          const medal = medalStyles[idx] ?? {
            badge: 'bg-slate-100 text-slate-700 border-slate-200',
            label: `#${idx + 1}`,
          };
          return (
            <Link
              key={stall.id}
              to={`/lapak/${stall.id}`}
              className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-emerald-50/60 hover:border-emerald-200 transition-all"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-extrabold shrink-0 ${medal.badge}`}
                >
                  <Award className="w-3 h-3" />
                  #{idx + 1}
                </span>
                <span className="text-xl shrink-0">{stall.bannerEmoji}</span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                    {stall.name}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {stall.category} • {stall.totalOrders} PO selesai
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0 space-y-0.5">
                <div className="inline-flex items-center gap-1 text-xs font-bold text-slate-800">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  {stall.rating.toFixed(1)}
                </div>
                <div className="flex items-center justify-end gap-1 text-[10px] font-semibold text-emerald-700">
                  <Clock className="w-3 h-3" />
                  {stall.onTimeScore}% tepat waktu
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
