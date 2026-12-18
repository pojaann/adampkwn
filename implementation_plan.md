# Implementation Plan: Yahuud (*Yakin dan aman hadirkan usaha unggulan digital*)

## 1. Tech Stack & Project Setup
- **Framework:** React 19 + TypeScript + Vite
- **Routing:** `react-router-dom` (BrowserRouter with clean URLs including `/lapak/:id`)
- **Styling:** Tailwind CSS (Emerald `#059669`, Amber `#F59E0B`, Slate/White surfaces) + Plus Jakarta Sans font
- **Icons:** `lucide-react`
- **Persistence:** `localStorage` + React Context (`YahuudContext`) pre-populated with realistic Indonesian campus UMKM data

## 2. Folder Structure
```text
yahuud/
├── index.html
├── package.json
├── vite.config.ts
├── implementation_plan.md
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── types/
    │   └── index.ts              # Strongly-typed models (Stall, Product, Order, Transaction, AdBilling, Chat, User)
    ├── data/
    │   └── seedData.ts           # Rich Indonesian campus UMKM seed data (Ayam Geprek Mas Budi, Kopi Kenangan Kampus, etc.)
    ├── context/
    │   └── YahuudContext.tsx     # Global state + localStorage persistence + all buyer/seller/billing/chat actions
    ├── utils/
    │   └── format.ts             # Currency (Rp), date/time WIB, PIN/ID generators, breadcrumb helpers
    ├── components/
    │   ├── layout/
    │   │   ├── AppShell.tsx      # Responsive shell (Desktop Fixed Sidebar + Top Bar; Mobile 3-slot Header + Drawer + Sub-header)
    │   │   ├── Sidebar.tsx       # Role-aware navigation, Yahuud branding, Role Switcher badge
    │   │   ├── TopHeader.tsx     # Desktop Header (Breadcrumbs, Search Box, Cart, Notifications, Profile Menu) & Mobile Header (Hamburger | Search flex-1 | Avatar)
    │   │   └── Breadcrumbs.tsx   # Dynamic route- and stall-aware breadcrumbs
    │   ├── common/
    │   │   ├── OrderProgressTracker.tsx  # 5-step interactive progress bar (Menunggu Konfirmasi -> Selesai)
    │   │   ├── PaymentModal.tsx          # QRIS mock QR, E-Wallet, Input Bukti Pembayaran, instant verification
    │   │   ├── ReceiptModal.tsx          # Digital receipt & Pick-Up PIN viewer
    │   │   ├── ChatDrawer.tsx            # Hubungi Penjual real-time in-app chat + quick replies + WhatsApp redirect
    │   │   └── CartDrawer.tsx            # Pre-order cart, Pick-Up slot selector, notes, checkout trigger
    │   └── marketplace/
    │       ├── StallCard.tsx             # UMKM stall card with Bersponsor, Verified, Titik Pick-Up, Rating
    │       ├── ProductCard.tsx           # Menu item card with Best Seller tag, Sisa Kuota PO, Add-to-cart
    │       └── LeaderboardWidget.tsx     # Top Lapak Kampus Minggu Ini widget
    └── pages/
        ├── HomePage.tsx                  # Hero, Lapak Unggulan (Iklan), Kategori, Rekomendasi Untukmu, Best Seller, Top Leaderboard
        ├── ExplorePage.tsx               # Real-time search + filters (Kategori, Harga, Rating, Slot Pick-Up, Best Seller)
        ├── LeaderboardPage.tsx           # Full Campus UMKM Leaderboard & Best Seller showcase
        ├── StallDetailPage.tsx           # /lapak/:id storefront, Titik Pick-Up, Katalog PO, Hubungi Penjual
        ├── MyOrdersPage.tsx              # Buyer active & past pre-orders with live 5-step progress tracker
        ├── TransactionHistoryPage.tsx    # Buyer Riwayat Transaksi + Digital Receipts
        ├── ProfilePage.tsx               # Buyer & Seller profile editing + Saved Stalls + Role switcher
        └── seller/
            ├── SellerDashboardPage.tsx   # Seller KPIs, quick status toggle (Buka/Tutup PO), active orders summary
            ├── SellerOrdersPage.tsx      # Incoming orders management + 1-click progress status updates
            ├── SellerCatalogPage.tsx     # Full Product Catalog CRUD (Create, Edit, Delete, Quota management)
            ├── SellerAdBillingPage.tsx   # Pusat Iklan & Billing ke Penyedia Layanan (Yahuud) + Invoice payment
            └── SellerFinancePage.tsx     # Buku Kas & Pencatatan Transaksi (Gross, Ad Spend, Net Income, Filterable ledger)
```

## 3. State Architecture (`YahuudContext`)
- **Active Role:** `'buyer' | 'seller'` persisted in `localStorage`, switchable from Sidebar & Profile menu.
- **Linked Seller Stall:** The Seller account manages `stall-1` (*Ayam Geprek Mas Budi*), enabling true end-to-end live demo interactions across roles (e.g., Buyer places PO -> Seller accepts & prepares -> Buyer sees live progress update & Pick-Up PIN; Seller pays Ad Billing -> Stall appears in Buyer's *Lapak Unggulan (Iklan)*).
- **Notifications:** Cross-role notifications triggered when orders are placed, statuses change, or ad invoices are paid.
- **All mutations** (cart, checkout, payment, order status updates, product CRUD, stall open/close, chat messages, ad invoices & activation, profile updates, saved stalls) persist immediately to `localStorage`.

## 4. Verification Plan
- Build check (`npm run build`) to guarantee zero TypeScript or bundling errors.
- Start Vite dev server and inspect via Browser Subagent on:
  - **Desktop (`1280x800`):** Fixed Left Sidebar, Top Header with Breadcrumbs + Search Box + Quick Profile, full interactive flow (Pre-order -> Payment -> Seller Status Update -> Transaction Log -> Ad Billing activation).
  - **Mobile (`375x812`):** Strict header order (Left Hamburger, Center Search Bar `flex-1`, Right Profile Avatar), compact sub-header breadcrumbs, and smooth slide-out drawer sidebar.
