import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Clock,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useYahuud } from '../../context/YahuudContext';
import { formatRupiah } from '../../utils/format';
import { PaymentModal } from './PaymentModal';
import { PaymentMethod } from '../../types';

export const CartDrawer: React.FC = () => {
  const navigate = useNavigate();
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    cartStall,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    placePreOrder,
  } = useYahuud();

  const [pickupSlot, setPickupSlot] = useState('12:00 WIB');
  const [notes, setNotes] = useState('');
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  useEffect(() => {
    if (cartStall && cartStall.pickupSlots.length > 0) {
      if (!cartStall.pickupSlots.includes(pickupSlot)) {
        setPickupSlot(cartStall.pickupSlots[0]);
      }
    }
  }, [cartStall, pickupSlot]);

  if (!isCartOpen) {
    return (
      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        title="Pembayaran Pre-Order"
        subtitle={cartStall ? `Lapak: ${cartStall.name}` : 'Yahuud Campus Checkout'}
        amount={cartTotal}
        recipientName={cartStall?.name ?? 'UMKM Yahuud'}
        onConfirmPayment={(method: PaymentMethod, paymentRef: string) => {
          const order = placePreOrder({
            pickupSlot,
            notes,
            paymentMethod: method,
            paymentRef,
          });
          setIsPaymentOpen(false);
          setIsCartOpen(false);
          setNotes('');
          if (order) {
            navigate('/pesanan');
          }
        }}
      />
    );
  }

  return (
    <>
      <div className="fixed inset-0 z-40 flex justify-end">
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
          onClick={() => setIsCartOpen(false)}
        />
        <div className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Keranjang Pre-Order
                </h2>
                <p className="text-xs text-slate-500">
                  {cartStall ? cartStall.name : 'Belum ada item dipilih'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              aria-label="Tutup keranjang"
              className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {cart.length === 0 ? (
              <div className="text-center py-14">
                <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <p className="text-sm font-bold text-slate-800">
                  Keranjang Pre-Order Masih Kosong
                </p>
                <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                  Yuk jelajahi lapak UMKM sekitar kampus dan pesan menu favoritmu tanpa antre!
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/jelajah');
                  }}
                  className="mt-4 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  Jelajah Lapak Sekarang
                </button>
              </div>
            ) : (
              <>
                {/* Pick-Up Location Info */}
                {cartStall && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-bold uppercase text-emerald-800">
                        Titik Pick-Up Kampus
                      </p>
                      <p className="text-xs font-semibold text-slate-900 mt-0.5">
                        {cartStall.pickupPoint}
                      </p>
                    </div>
                  </div>
                )}

                {/* Items List */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700 uppercase">
                      Daftar Menu ({cart.length})
                    </span>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-xs font-semibold text-rose-600 hover:text-rose-700 cursor-pointer"
                    >
                      Kosongkan
                    </button>
                  </div>

                  {cart.map((item) => (
                    <div
                      key={item.productId}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 bg-white"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xl shrink-0">
                          {item.emoji}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 truncate">
                            {item.name}
                          </p>
                          <p className="text-xs font-semibold text-emerald-700 mt-0.5">
                            {formatRupiah(item.price)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.quantity - 1)
                          }
                          aria-label="Kurangi jumlah"
                          className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-slate-800">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.quantity + 1)
                          }
                          aria-label="Tambah jumlah"
                          className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId)}
                          aria-label="Hapus item"
                          className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pick-Up Schedule */}
                {cartStall && (
                  <div className="space-y-2">
                    <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      Pilih Jadwal Pick-Up
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {cartStall.pickupSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setPickupSlot(slot)}
                          className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                            pickupSlot === slot
                              ? 'bg-amber-50 border-amber-500 text-amber-800 ring-2 ring-amber-500/20'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Notes */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase">
                    Catatan untuk Penjual (Opsional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Sambal dipisah, kurangin es, atau titip pesan untuk jilid..."
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
                  />
                </div>
              </>
            )}
          </div>

          {/* Footer Checkout */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-slate-100 bg-slate-50 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-600">Total Pre-Order</span>
                <span className="text-lg font-extrabold text-slate-900">
                  {formatRupiah(cartTotal)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsPaymentOpen(true)}
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm shadow-emerald-600/20 transition-all cursor-pointer"
              >
                Lanjut ke Pembayaran Digital
              </button>
            </div>
          )}
        </div>
      </div>

      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        title="Pembayaran Pre-Order"
        subtitle={
          cartStall
            ? `${cartStall.name} • Pick-Up ${pickupSlot}`
            : 'Yahuud Campus Checkout'
        }
        amount={cartTotal}
        recipientName={cartStall?.name ?? 'UMKM Yahuud'}
        onConfirmPayment={(method: PaymentMethod, paymentRef: string) => {
          const order = placePreOrder({
            pickupSlot,
            notes,
            paymentMethod: method,
            paymentRef,
          });
          setIsPaymentOpen(false);
          setIsCartOpen(false);
          setNotes('');
          if (order) {
            navigate('/pesanan');
          }
        }}
      />
    </>
  );
};
