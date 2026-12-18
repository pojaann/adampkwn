import React, { useState } from 'react';
import { CheckCircle2, Info, ShoppingBag, AlertTriangle } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { TopHeader } from './TopHeader';
import { useYahuud } from '../../context/YahuudContext';
import { CartDrawer } from '../common/CartDrawer';
import { ChatDrawer } from '../common/ChatDrawer';
import { formatRupiah } from '../../utils/format';

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const { toast, role, cartCount, cartTotal, setIsCartOpen } = useYahuud();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <div className="md:pl-64 lg:pl-72 flex flex-col min-h-screen">
        <TopHeader onOpenMobileMenu={() => setIsMobileSidebarOpen(true)} />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-5 sm:py-6 max-w-7xl w-full mx-auto pb-24 md:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Floating Cart Pill when items exist */}
      {role === 'buyer' && cartCount > 0 && (
        <div className="md:hidden fixed bottom-4 inset-x-4 z-30">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
          >
            <span className="flex items-center gap-2.5 text-sm font-bold">
              <ShoppingBag className="w-4 h-4" />
              <span>{cartCount} Item di Keranjang PO</span>
            </span>
            <span className="text-sm font-extrabold">{formatRupiah(cartTotal)}</span>
          </button>
        </div>
      )}

      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 max-w-sm animate-fade-in">
          <div
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg border text-sm font-semibold ${
              toast.type === 'success'
                ? 'bg-emerald-600 text-white border-emerald-500'
                : toast.type === 'warning'
                ? 'bg-amber-500 text-white border-amber-400'
                : 'bg-slate-900 text-white border-slate-700'
            }`}
          >
            {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
            {toast.type === 'warning' && <AlertTriangle className="w-4 h-4 shrink-0" />}
            {toast.type === 'info' && <Info className="w-4 h-4 shrink-0" />}
            <span>{toast.text}</span>
          </div>
        </div>
      )}

      <CartDrawer />
      <ChatDrawer />
    </div>
  );
};
