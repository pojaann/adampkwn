import React from 'react';
import { Check, ChefHat, Clock, MapPin, PackageCheck, ShieldCheck } from 'lucide-react';
import { OrderStatus } from '../../types';

export const ORDER_STEPS: {
  status: OrderStatus;
  shortLabel: string;
  description: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    status: 'Menunggu Konfirmasi',
    shortLabel: 'Menunggu Konfirmasi',
    description: 'Pesanan & pembayaran diterima, menunggu konfirmasi lapak',
    icon: Clock,
  },
  {
    status: 'Diterima Penjual',
    shortLabel: 'Diterima Penjual',
    description: 'Penjual telah menerima pesanan PO kamu',
    icon: ShieldCheck,
  },
  {
    status: 'Sedang Disiapkan',
    shortLabel: 'Sedang Disiapkan',
    description: 'Menu sedang dimasak/diproses dengan segar',
    icon: ChefHat,
  },
  {
    status: 'Siap Diambil (Pick-Up)',
    shortLabel: 'Siap Diambil',
    description: 'Tunggu di titik pick-up & tunjukkan PIN Pick-Up',
    icon: MapPin,
  },
  {
    status: 'Selesai',
    shortLabel: 'Selesai',
    description: 'Pesanan telah diambil pembeli',
    icon: PackageCheck,
  },
];

interface OrderProgressTrackerProps {
  currentStatus: OrderStatus;
  pickupPin?: string;
  pickupPoint?: string;
}

export const OrderProgressTracker: React.FC<OrderProgressTrackerProps> = ({
  currentStatus,
  pickupPin,
  pickupPoint,
}) => {
  const currentIdx = ORDER_STEPS.findIndex((s) => s.status === currentStatus);

  return (
    <div className="space-y-3">
      {/* Desktop/Tablet Horizontal Stepper */}
      <div className="hidden sm:block">
        <div className="relative flex items-start justify-between">
          {/* Background line */}
          <div className="absolute top-4 left-6 right-6 h-1 bg-slate-200 rounded-full" />
          {/* Active progress line */}
          <div
            className="absolute top-4 left-6 h-1 bg-emerald-600 rounded-full transition-all duration-500"
            style={{
              width:
                currentIdx <= 0
                  ? '0%'
                  : `calc(${(currentIdx / (ORDER_STEPS.length - 1)) * 100}% - 3rem)`,
            }}
          />

          {ORDER_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isCompleted = idx < currentIdx || currentStatus === 'Selesai';
            const isCurrent = idx === currentIdx && currentStatus !== 'Selesai';
            const isPickupReady =
              step.status === 'Siap Diambil (Pick-Up)' &&
              currentStatus === 'Siap Diambil (Pick-Up)';

            return (
              <div
                key={step.status}
                className="relative z-10 flex flex-col items-center text-center w-1/5 px-1"
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                    isPickupReady
                      ? 'bg-amber-500 border-amber-500 text-white ring-4 ring-amber-100 animate-pulse'
                      : isCompleted
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : isCurrent
                      ? 'bg-white border-emerald-600 text-emerald-600 ring-4 ring-emerald-100'
                      : 'bg-white border-slate-300 text-slate-400'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  ) : (
                    <Icon className="w-4 h-4" />
                  )}
                </div>
                <span
                  className={`mt-2 text-[11px] leading-tight font-semibold ${
                    isPickupReady
                      ? 'text-amber-700 font-bold'
                      : idx <= currentIdx
                      ? 'text-slate-900'
                      : 'text-slate-400'
                  }`}
                >
                  {step.shortLabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Vertical Stepper */}
      <div className="sm:hidden space-y-2.5">
        {ORDER_STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isCompleted = idx < currentIdx || currentStatus === 'Selesai';
          const isCurrent = idx === currentIdx && currentStatus !== 'Selesai';
          const isPickupReady =
            step.status === 'Siap Diambil (Pick-Up)' &&
            currentStatus === 'Siap Diambil (Pick-Up)';

          return (
            <div key={step.status} className="flex items-center gap-3">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border-2 ${
                  isPickupReady
                    ? 'bg-amber-500 border-amber-500 text-white'
                    : isCompleted
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : isCurrent
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-700'
                    : 'bg-white border-slate-200 text-slate-400'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Icon className="w-3.5 h-3.5" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className={`text-xs font-semibold ${
                    isPickupReady
                      ? 'text-amber-700 font-bold'
                      : idx <= currentIdx
                      ? 'text-slate-900'
                      : 'text-slate-400'
                  }`}
                >
                  {step.status}
                </p>
                {isCurrent && (
                  <p className="text-[11px] text-slate-500">{step.description}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Highlight Pick-Up PIN Banner when Ready */}
      {currentStatus === 'Siap Diambil (Pick-Up)' && pickupPin && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-amber-900">
                Pesanan Siap Diambil di Titik Pick-Up!
              </p>
              {pickupPoint && (
                <p className="text-xs text-amber-800">{pickupPoint}</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-amber-300 self-start sm:self-center">
            <span className="text-[11px] font-semibold text-slate-500 uppercase">
              PIN Pick-Up:
            </span>
            <span className="text-sm font-extrabold tracking-wider text-emerald-700">
              {pickupPin}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
