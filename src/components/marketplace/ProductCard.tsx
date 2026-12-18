import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Flame, Plus, ShoppingBag } from 'lucide-react';
import { Product } from '../../types';
import { useYahuud } from '../../context/YahuudContext';
import { formatRupiah } from '../../utils/format';

interface ProductCardProps {
  product: Product;
  showStallLink?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  showStallLink = true,
}) => {
  const { stalls, addToCart, setIsCartOpen, role } = useYahuud();
  const stall = stalls.find((s) => s.id === product.stallId);
  const canOrder =
    Boolean(stall?.isOpenPO) && product.isAvailable && product.remainingQuota > 0;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all p-4 flex flex-col justify-between gap-3">
      <div>
        <div className="flex items-start gap-3">
          <div
            className={`w-14 h-14 rounded-2xl ${product.imageBg} border border-slate-200/70 flex items-center justify-center text-3xl shrink-0`}
          >
            {product.emoji}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 flex-wrap mb-1">
              {product.isBestSeller && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                  <Flame className="w-3 h-3 text-amber-600 fill-amber-500" />
                  Best Seller
                </span>
              )}
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                {product.category}
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-900 leading-snug">
              {product.name}
            </h4>
            {showStallLink && stall && (
              <Link
                to={`/lapak/${stall.id}`}
                className="text-xs font-semibold text-emerald-700 hover:underline mt-0.5 inline-block truncate max-w-full"
              >
                {stall.name}
              </Link>
            )}
          </div>
        </div>

        <p className="text-xs text-slate-500 mt-2.5 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
      </div>

      <div className="space-y-2.5 pt-2 border-t border-slate-100">
        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3 text-slate-400" />
            Estimasi {product.prepTimeMinutes} mnt
          </span>
          <span
            className={`font-semibold ${
              product.remainingQuota <= 5 ? 'text-rose-600' : 'text-emerald-700'
            }`}
          >
            Sisa Kuota PO: {product.remainingQuota}/{product.dailyQuota}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-base font-extrabold text-slate-900">
              {formatRupiah(product.price)}
            </p>
            <p className="text-[10px] text-slate-400">{product.soldCount} terjual</p>
          </div>

          {role === 'buyer' ? (
            <button
              type="button"
              disabled={!canOrder}
              onClick={() => {
                const res = addToCart(product, 1);
                if (res.ok) {
                  // Leave cart closed unless user opens or add quick button
                }
              }}
              onDoubleClick={() => {
                if (canOrder) setIsCartOpen(true);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                canOrder
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              {canOrder ? (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Pesan PO</span>
                </>
              ) : (
                <span>Habis / Tutup</span>
              )}
            </button>
          ) : (
            <Link
              to={`/lapak/${product.stallId}`}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Lihat</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
