import React from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useYahuud } from '../../context/YahuudContext';

interface Crumb {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  compact?: boolean;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ compact = false }) => {
  const location = useLocation();
  const params = useParams();
  const [searchParams] = useSearchParams();
  const { stalls } = useYahuud();

  const crumbs: Crumb[] = [];
  const path = location.pathname;

  if (path.startsWith('/penjual')) {
    crumbs.push({ label: 'Dashboard Penjual', to: '/penjual' });
    if (path === '/penjual/pesanan') crumbs.push({ label: 'Pesanan Masuk' });
    else if (path === '/penjual/katalog') crumbs.push({ label: 'Kelola Katalog' });
    else if (path === '/penjual/iklan') crumbs.push({ label: 'Pusat Iklan & Billing' });
    else if (path === '/penjual/keuangan') crumbs.push({ label: 'Buku Kas & Transaksi' });
    else if (path === '/penjual/profil') crumbs.push({ label: 'Profil Usaha' });
    else crumbs.push({ label: 'Ringkasan Usaha' });
  } else {
    crumbs.push({ label: 'Beranda', to: '/' });

    if (path === '/jelajah') {
      const cat = searchParams.get('kategori');
      if (cat && cat !== 'Semua') {
        crumbs.push({ label: 'Jelajah Lapak', to: '/jelajah' });
        crumbs.push({ label: cat });
      } else {
        crumbs.push({ label: 'Jelajah Lapak' });
      }
    } else if (path === '/leaderboard') {
      crumbs.push({ label: 'Leaderboard & Best Seller' });
    } else if (path === '/pesanan') {
      crumbs.push({ label: 'Pesanan Saya' });
    } else if (path === '/riwayat') {
      crumbs.push({ label: 'Riwayat Transaksi' });
    } else if (path === '/profil') {
      crumbs.push({ label: 'Profil Saya' });
    } else if (path.startsWith('/lapak/')) {
      const stallId = params.id || path.split('/lapak/')[1];
      const stall = stalls.find((s) => s.id === stallId);
      if (stall) {
        crumbs.push({
          label: stall.category,
          to: `/jelajah?kategori=${encodeURIComponent(stall.category)}`,
        });
        crumbs.push({ label: stall.name });
      } else {
        crumbs.push({ label: 'Detail Lapak' });
      }
    }
  }

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center flex-wrap gap-1 ${
        compact ? 'text-xs' : 'text-sm'
      } text-slate-500`}
    >
      {crumbs.map((crumb, idx) => {
        const isLast = idx === crumbs.length - 1;
        return (
          <React.Fragment key={`${crumb.label}-${idx}`}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
            {crumb.to && !isLast ? (
              <Link
                to={crumb.to}
                className="hover:text-emerald-700 font-medium transition-colors truncate max-w-[140px] sm:max-w-[200px]"
              >
                {crumb.label}
              </Link>
            ) : (
              <span
                className={`truncate max-w-[180px] sm:max-w-[240px] ${
                  isLast ? 'font-semibold text-slate-800' : 'font-medium'
                }`}
              >
                {crumb.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
