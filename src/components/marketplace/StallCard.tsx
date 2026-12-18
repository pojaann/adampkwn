import React from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
  Star,
} from 'lucide-react';
import { Stall } from '../../types';
import { useYahuud } from '../../context/YahuudContext';

interface StallCardProps {
  stall: Stall;
  compact?: boolean;
}

export const StallCard: React.FC<StallCardProps> = ({ stall, compact = false }) => {
  const { buyerProfile, toggleSavedStall } = useYahuud();
  const isSaved = buyerProfile.savedStallIds.includes(stall.id);

  return (
    <div
      className={`group relative bg-white rounded-2xl border transition-all duration-200 overflow-hidden flex flex-col ${
        stall.isSponsored
          ? 'border-amber-300 shadow-sm shadow-amber-500/10 hover:border-amber-400 hover:shadow-md'
          : 'border-slate-200 hover:border-emerald-300 hover:shadow-md'
      }`}
    >
      {/* Top Banner Strip */}
      <div
        className={`relative px-4 pt-4 pb-3 flex items-start justify-between gap-3 ${
          stall.isSponsored
            ? 'bg-gradient-to-br from-amber-50/90 via-white to-emerald-50/40'
            : 'bg-gradient-to-br from-slate-50 via-white to-emerald-50/30'
        }`}
      >
        <Link to={`/lapak/${stall.id}`} className="flex items-center gap-3 min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform">
            {stall.bannerEmoji}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                {stall.category}
              </span>
              {stall.isSponsored && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                  <Sparkles className="w-2.5 h-2.5" /> Bersponsor
                </span>
              )}
            </div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate mt-1 group-hover:text-emerald-700 transition-colors">
              {stall.name}
            </h3>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => toggleSavedStall(stall.id)}
          aria-label={isSaved ? 'Hapus dari tersimpan' : 'Simpan lapak'}
          className={`p-2 rounded-xl border transition-colors shrink-0 cursor-pointer ${
            isSaved
              ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
              : 'bg-white border-slate-200 text-slate-400 hover:text-emerald-600'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Body */}
      <div className="px-4 pb-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {!compact && (
            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
              {stall.description}
            </p>
          )}

          {/* Verified + Rating + Status */}
          <div className="flex items-center flex-wrap gap-x-3 gap-y-1.5 mt-2.5 text-xs">
            <span className="inline-flex items-center gap-1 font-bold text-slate-800">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              {stall.rating.toFixed(1)}
              <span className="font-normal text-slate-400">({stall.reviewCount})</span>
            </span>

            {stall.isVerified && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Terverifikasi
              </span>
            )}

            <span
              className={`ml-auto text-[11px] font-bold px-2 py-0.5 rounded-full ${
                stall.isOpenPO
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-rose-100 text-rose-700'
              }`}
            >
              {stall.isOpenPO ? 'Buka Pre-Order' : 'Tutup'}
            </span>
          </div>
        </div>

        {/* Pick-Up Point & CTA */}
        <div className="pt-2.5 border-t border-slate-100 space-y-2.5">
          <div className="flex items-start gap-1.5 text-xs text-slate-600">
            <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
            <span className="line-clamp-1 font-medium">{stall.pickupPoint}</span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
              <Clock className="w-3 h-3" />
              {stall.pickupSlots.length} slot PO • {stall.totalOrders}+ order
            </span>
            <Link
              to={`/lapak/${stall.id}`}
              className="inline-flex items-center justify-center px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
            >
              Lihat Lapak
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
