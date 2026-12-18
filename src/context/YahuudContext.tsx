import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AdInvoice,
  AdPackage,
  AppNotification,
  BuyerProfile,
  CartItem,
  ChatMessage,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  Stall,
  TransactionRecord,
  UserRole,
} from '../types';
import {
  INITIAL_AD_INVOICES,
  INITIAL_BUYER_PROFILE,
  INITIAL_CHATS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_STALLS,
  INITIAL_TRANSACTIONS,
  SELLER_OWNED_STALL_ID,
} from '../data/seedData';
import { generateId, generatePickupPin } from '../utils/format';

const STORAGE_KEY = 'yahuud_app_state_v1';

interface PersistedState {
  role: UserRole;
  buyerProfile: BuyerProfile;
  stalls: Stall[];
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  transactions: TransactionRecord[];
  adInvoices: AdInvoice[];
  chats: Record<string, ChatMessage[]>;
  notifications: AppNotification[];
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (parsed && Array.isArray(parsed.stalls) && Array.isArray(parsed.products)) {
        return {
          role: parsed.role === 'seller' ? 'seller' : 'buyer',
          buyerProfile: parsed.buyerProfile ?? INITIAL_BUYER_PROFILE,
          stalls: parsed.stalls,
          products: parsed.products,
          cart: parsed.cart ?? [],
          orders: parsed.orders ?? INITIAL_ORDERS,
          transactions: parsed.transactions ?? INITIAL_TRANSACTIONS,
          adInvoices: parsed.adInvoices ?? INITIAL_AD_INVOICES,
          chats: parsed.chats ?? INITIAL_CHATS,
          notifications: parsed.notifications ?? INITIAL_NOTIFICATIONS,
        };
      }
    }
  } catch {
    // Fallback to seed data
  }
  return {
    role: 'buyer',
    buyerProfile: INITIAL_BUYER_PROFILE,
    stalls: INITIAL_STALLS,
    products: INITIAL_PRODUCTS,
    cart: [],
    orders: INITIAL_ORDERS,
    transactions: INITIAL_TRANSACTIONS,
    adInvoices: INITIAL_AD_INVOICES,
    chats: INITIAL_CHATS,
    notifications: INITIAL_NOTIFICATIONS,
  };
}

export interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'info' | 'warning';
}

interface YahuudContextValue {
  role: UserRole;
  setRole: (role: UserRole) => void;
  switchRole: () => void;

  buyerProfile: BuyerProfile;
  updateBuyerProfile: (updates: Partial<BuyerProfile>) => void;
  toggleSavedStall: (stallId: string) => void;

  stalls: Stall[];
  sellerStall: Stall;
  updateSellerStall: (updates: Partial<Stall>) => void;
  toggleSellerOpenPO: () => void;

  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'stallId' | 'soldCount' | 'isBestSeller'>) => void;
  updateProduct: (productId: string, updates: Partial<Product>) => void;
  deleteProduct: (productId: string) => void;

  cart: CartItem[];
  cartStall: Stall | null;
  cartTotal: number;
  cartCount: number;
  addToCart: (product: Product, quantity?: number) => { ok: boolean; reason?: string };
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;

  orders: Order[];
  placePreOrder: (params: {
    pickupSlot: string;
    notes: string;
    paymentMethod: PaymentMethod;
    paymentRef: string;
  }) => Order | null;
  updateOrderStatus: (orderId: string, nextStatus: OrderStatus) => void;
  rateOrder: (orderId: string, rating: number) => void;

  transactions: TransactionRecord[];
  adInvoices: AdInvoice[];
  createAdInvoice: (pkg: AdPackage) => AdInvoice;
  payAdInvoice: (invoiceId: string, paymentMethod: PaymentMethod, paymentRef: string) => void;

  chats: Record<string, ChatMessage[]>;
  sendChatMessage: (stallId: string, text: string, sender?: 'buyer' | 'seller') => void;

  notifications: AppNotification[];
  unreadCountForCurrentRole: number;
  markAllNotificationsRead: () => void;

  searchQuery: string;
  setSearchQuery: (q: string) => void;

  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  activeChatStallId: string | null;
  openChatWithStall: (stallId: string) => void;
  closeChat: () => void;

  toast: ToastMessage | null;
  showToast: (text: string, type?: ToastMessage['type']) => void;
  resetDemoData: () => void;
}

const YahuudContext = createContext<YahuudContextValue | undefined>(undefined);

export const YahuudProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeChatStallId, setActiveChatStallId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const showToast = (text: string, type: ToastMessage['type'] = 'success') => {
    const id = generateId('TST');
    setToast({ id, text, type });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3500);
  };

  const setRole = (role: UserRole) => {
    setState((prev) => ({ ...prev, role }));
    showToast(
      role === 'seller'
        ? 'Beralih ke Mode Penjual (Ayam Geprek Mas Budi)'
        : 'Beralih ke Mode Pembeli',
      'info'
    );
  };

  const switchRole = () => {
    setRole(state.role === 'buyer' ? 'seller' : 'buyer');
  };

  const updateBuyerProfile = (updates: Partial<BuyerProfile>) => {
    setState((prev) => {
      const updated = { ...prev.buyerProfile, ...updates };
      if (updates.name) {
        const parts = updates.name.trim().split(/\s+/);
        updated.avatarInitials =
          parts.length >= 2
            ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
            : updates.name.slice(0, 2).toUpperCase();
      }
      return { ...prev, buyerProfile: updated };
    });
    showToast('Profil pembeli berhasil diperbarui');
  };

  const toggleSavedStall = (stallId: string) => {
    setState((prev) => {
      const exists = prev.buyerProfile.savedStallIds.includes(stallId);
      const savedStallIds = exists
        ? prev.buyerProfile.savedStallIds.filter((id) => id !== stallId)
        : [...prev.buyerProfile.savedStallIds, stallId];
      showToast(
        exists ? 'Lapak dihapus dari daftar tersimpan' : 'Lapak disimpan ke favorit kamu',
        'info'
      );
      return {
        ...prev,
        buyerProfile: {
          ...prev.buyerProfile,
          savedStallIds,
        },
      };
    });
  };

  const sellerStall = useMemo(() => {
    return (
      state.stalls.find((s) => s.id === SELLER_OWNED_STALL_ID) ?? state.stalls[0]
    );
  }, [state.stalls]);

  const updateSellerStall = (updates: Partial<Stall>) => {
    setState((prev) => ({
      ...prev,
      stalls: prev.stalls.map((s) =>
        s.id === SELLER_OWNED_STALL_ID ? { ...s, ...updates } : s
      ),
    }));
    showToast('Profil lapak usaha berhasil diperbarui');
  };

  const toggleSellerOpenPO = () => {
    const nextOpen = !sellerStall.isOpenPO;
    setState((prev) => ({
      ...prev,
      stalls: prev.stalls.map((s) =>
        s.id === SELLER_OWNED_STALL_ID ? { ...s, isOpenPO: nextOpen } : s
      ),
    }));
    showToast(
      nextOpen ? 'Lapak sekarang BUKA Pre-Order!' : 'Lapak sementara TUTUP Pre-Order',
      nextOpen ? 'success' : 'warning'
    );
  };

  const addProduct = (
    productData: Omit<Product, 'id' | 'stallId' | 'soldCount' | 'isBestSeller'>
  ) => {
    const newProduct: Product = {
      ...productData,
      id: generateId('PRD'),
      stallId: SELLER_OWNED_STALL_ID,
      soldCount: 0,
      isBestSeller: false,
    };
    setState((prev) => ({
      ...prev,
      products: [newProduct, ...prev.products],
    }));
    showToast(`Menu "${newProduct.name}" berhasil ditambahkan ke katalog`);
  };

  const updateProduct = (productId: string, updates: Partial<Product>) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === productId ? { ...p, ...updates } : p)),
    }));
    showToast('Produk berhasil diperbarui');
  };

  const deleteProduct = (productId: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== productId),
      cart: prev.cart.filter((c) => c.productId !== productId),
    }));
    showToast('Produk dihapus dari katalog', 'info');
  };

  const cartStall = useMemo(() => {
    if (state.cart.length === 0) return null;
    const stallId = state.cart[0].stallId;
    return state.stalls.find((s) => s.id === stallId) ?? null;
  }, [state.cart, state.stalls]);

  const cartTotal = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [state.cart]
  );

  const cartCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    [state.cart]
  );

  const addToCart = (
    product: Product,
    quantity = 1
  ): { ok: boolean; reason?: string } => {
    const stall = state.stalls.find((s) => s.id === product.stallId);
    if (!stall || !stall.isOpenPO) {
      showToast('Maaf, lapak ini sedang tutup Pre-Order.', 'warning');
      return { ok: false, reason: 'closed' };
    }
    if (!product.isAvailable || product.remainingQuota <= 0) {
      showToast('Kuota PO harian menu ini sudah habis.', 'warning');
      return { ok: false, reason: 'out_of_stock' };
    }

    if (state.cart.length > 0 && state.cart[0].stallId !== product.stallId) {
      const currentStallName = cartStall?.name ?? 'lapak lain';
      // Replace cart cleanly after confirming? Let's inform & replace if user clicks, or let's replace automatically with clear toast, OR return conflict so UI can handle cleanly. Better: replace cart only if user confirms OR let's replace with a clear notification? Actually replacing silently could surprise; let's check: in Cart we can allow 1 stall per PO, and if different stall, let's clear and add with an informative toast!
      setState((prev) => ({
        ...prev,
        cart: [
          {
            productId: product.id,
            stallId: product.stallId,
            name: product.name,
            price: product.price,
            quantity: Math.min(quantity, product.remainingQuota),
            emoji: product.emoji,
          },
        ],
      }));
      showToast(
        `Keranjang diganti dari ${currentStallName} ke ${stall.name} (1 PO per lapak)`,
        'info'
      );
      return { ok: true };
    }

    const existing = state.cart.find((c) => c.productId === product.id);
    const currentQty = existing ? existing.quantity : 0;
    if (currentQty + quantity > product.remainingQuota) {
      showToast(`Maksimal sisa kuota PO: ${product.remainingQuota} porsi`, 'warning');
      return { ok: false, reason: 'quota_exceeded' };
    }

    setState((prev) => {
      const found = prev.cart.find((c) => c.productId === product.id);
      const nextCart = found
        ? prev.cart.map((c) =>
            c.productId === product.id
              ? { ...c, quantity: c.quantity + quantity }
              : c
          )
        : [
            ...prev.cart,
            {
              productId: product.id,
              stallId: product.stallId,
              name: product.name,
              price: product.price,
              quantity,
              emoji: product.emoji,
            },
          ];
      return { ...prev, cart: nextCart };
    });

    showToast(`${product.name} masuk ke keranjang PO`);
    return { ok: true };
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    const product = state.products.find((p) => p.id === productId);
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const maxAllowed = product ? product.remainingQuota : quantity;
    const clamped = Math.min(quantity, maxAllowed);
    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((c) =>
        c.productId === productId ? { ...c, quantity: clamped } : c
      ),
    }));
  };

  const removeFromCart = (productId: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => c.productId !== productId),
    }));
  };

  const clearCart = () => {
    setState((prev) => ({ ...prev, cart: [] }));
  };

  const placePreOrder = ({
    pickupSlot,
    notes,
    paymentMethod,
    paymentRef,
  }: {
    pickupSlot: string;
    notes: string;
    paymentMethod: PaymentMethod;
    paymentRef: string;
  }): Order | null => {
    if (state.cart.length === 0 || !cartStall) return null;

    const nowIso = new Date().toISOString();
    const orderId = generateId('PO');
    const transactionId = generateId('TRX');
    const pickupPin = generatePickupPin();
    const totalAmount = cartTotal;

    const newOrder: Order = {
      id: orderId,
      transactionId,
      stallId: cartStall.id,
      stallName: cartStall.name,
      pickupPoint: cartStall.pickupPoint,
      buyerId: 'buyer-1',
      buyerName: state.buyerProfile.name,
      buyerPhone: state.buyerProfile.phone,
      buyerFaculty: state.buyerProfile.faculty,
      items: state.cart.map((c) => ({
        productId: c.productId,
        name: c.name,
        price: c.price,
        quantity: c.quantity,
        emoji: c.emoji,
      })),
      totalAmount,
      pickupSlot,
      notes,
      paymentMethod,
      paymentRef,
      status: 'Menunggu Konfirmasi',
      pickupPin,
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    const itemsSummary = state.cart.map((c) => `${c.quantity}x ${c.name}`).join(', ');
    const newTransaction: TransactionRecord = {
      id: transactionId,
      type: 'Penjualan PO',
      stallId: cartStall.id,
      stallName: cartStall.name,
      title: `PO #${orderId} — ${state.buyerProfile.name}`,
      description: `${itemsSummary} (Pick-Up ${pickupSlot})`,
      amount: totalAmount,
      paymentMethod,
      paymentRef,
      status: 'Berhasil',
      createdAt: nowIso,
      orderId,
    };

    const sellerNotif: AppNotification = {
      id: generateId('NTF'),
      targetRole: 'seller',
      title: 'Pesanan PO Baru Masuk!',
      message: `${state.buyerProfile.name} memesan ${itemsSummary} untuk slot ${pickupSlot}.`,
      createdAt: nowIso,
      read: false,
      linkTo: '/penjual/pesanan',
    };

    const buyerNotif: AppNotification = {
      id: generateId('NTF'),
      targetRole: 'buyer',
      title: 'Pembayaran PO Berhasil!',
      message: `Pesanan #${orderId} di ${cartStall.name} menunggu konfirmasi penjual. PIN Pick-Up: ${pickupPin}.`,
      createdAt: nowIso,
      read: false,
      linkTo: '/pesanan',
    };

    setState((prev) => {
      const updatedProducts = prev.products.map((prod) => {
        const ordered = prev.cart.find((c) => c.productId === prod.id);
        if (!ordered) return prod;
        const nextSold = prod.soldCount + ordered.quantity;
        return {
          ...prod,
          remainingQuota: Math.max(0, prod.remainingQuota - ordered.quantity),
          soldCount: nextSold,
          isBestSeller: prod.isBestSeller || nextSold >= 150,
        };
      });

      const updatedStalls = prev.stalls.map((st) =>
        st.id === cartStall.id ? { ...st, totalOrders: st.totalOrders + 1 } : st
      );

      return {
        ...prev,
        products: updatedProducts,
        stalls: updatedStalls,
        orders: [newOrder, ...prev.orders],
        transactions: [newTransaction, ...prev.transactions],
        notifications: [sellerNotif, buyerNotif, ...prev.notifications],
        cart: [],
      };
    });

    showToast(`Pre-Order #${orderId} berhasil dibayar & dicatat!`);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, nextStatus: OrderStatus) => {
    const targetOrder = state.orders.find((o) => o.id === orderId);
    if (!targetOrder) return;
    const nowIso = new Date().toISOString();

    const statusDescriptionMap: Record<OrderStatus, string> = {
      'Menunggu Konfirmasi': 'Pesanan menunggu konfirmasi penjual.',
      'Diterima Penjual': `Pesanan #${orderId} telah diterima oleh ${targetOrder.stallName}!`,
      'Sedang Disiapkan': `Pesanan #${orderId} sedang dimasak/disiapkan untuk slot ${targetOrder.pickupSlot}.`,
      'Siap Diambil (Pick-Up)': `Pesanan #${orderId} SIAP DIAMBIL di ${targetOrder.pickupPoint}! Tunjukkan PIN: ${targetOrder.pickupPin}.`,
      Selesai: `Pesanan #${orderId} telah selesai diambil. Terima kasih telah mendukung UMKM kampus!`,
    };

    const buyerNotif: AppNotification = {
      id: generateId('NTF'),
      targetRole: 'buyer',
      title: `Status Pesanan: ${nextStatus}`,
      message: statusDescriptionMap[nextStatus],
      createdAt: nowIso,
      read: false,
      linkTo: '/pesanan',
    };

    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId ? { ...o, status: nextStatus, updatedAt: nowIso } : o
      ),
      notifications: [buyerNotif, ...prev.notifications],
    }));

    showToast(`Status pesanan #${orderId} diperbarui: ${nextStatus}`);
  };

  const rateOrder = (orderId: string, rating: number) => {
    const order = state.orders.find((o) => o.id === orderId);
    if (!order || order.ratingGiven) return;

    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId ? { ...o, ratingGiven: rating } : o
      ),
      stalls: prev.stalls.map((st) => {
        if (st.id !== order.stallId) return st;
        const newCount = st.reviewCount + 1;
        const newRating = Number(
          ((st.rating * st.reviewCount + rating) / newCount).toFixed(1)
        );
        return { ...st, reviewCount: newCount, rating: newRating };
      }),
    }));
    showToast(`Terima kasih! Penilaian bintang ${rating} terkirim.`);
  };

  const createAdInvoice = (pkg: AdPackage): AdInvoice => {
    const nowIso = new Date().toISOString();
    const newInvoice: AdInvoice = {
      id: generateId('INV'),
      invoiceNumber: `INV-YHD-${Math.floor(100000 + Math.random() * 900000)}`,
      stallId: sellerStall.id,
      stallName: sellerStall.name,
      packageId: pkg.id,
      packageName: pkg.name,
      durationDays: pkg.durationDays,
      amount: pkg.price,
      status: 'Menunggu Pembayaran',
      createdAt: nowIso,
    };
    setState((prev) => ({
      ...prev,
      adInvoices: [newInvoice, ...prev.adInvoices],
    }));
    showToast(`Tagihan ${newInvoice.invoiceNumber} diterbitkan`, 'info');
    return newInvoice;
  };

  const payAdInvoice = (
    invoiceId: string,
    paymentMethod: PaymentMethod,
    paymentRef: string
  ) => {
    const inv = state.adInvoices.find((i) => i.id === invoiceId);
    if (!inv || inv.status === 'Lunas') return;

    const nowIso = new Date().toISOString();
    const sponsoredUntil = new Date(
      Date.now() + inv.durationDays * 86400000
    ).toISOString();

    const newTx: TransactionRecord = {
      id: generateId('TRX'),
      type: 'Biaya Iklan',
      stallId: inv.stallId,
      stallName: inv.stallName,
      title: `Pembayaran Tagihan Iklan #${inv.invoiceNumber}`,
      description: `${inv.packageName} (${inv.durationDays} Hari) — Penyedia Layanan Yahuud`,
      amount: inv.amount,
      paymentMethod,
      paymentRef,
      status: 'Lunas',
      createdAt: nowIso,
      invoiceId: inv.invoiceNumber,
    };

    const buyerNotif: AppNotification = {
      id: generateId('NTF'),
      targetRole: 'buyer',
      title: 'Promo Lapak Unggulan Baru!',
      message: `${inv.stallName} kini tampil di Lapak Unggulan Kampus! Cek menu PO terbarunya.`,
      createdAt: nowIso,
      read: false,
      linkTo: `/lapak/${inv.stallId}`,
    };

    const sellerNotif: AppNotification = {
      id: generateId('NTF'),
      targetRole: 'seller',
      title: 'Iklan Lapak Aktif!',
      message: `Tagihan #${inv.invoiceNumber} lunas. Lapak kamu kini tampil di slot "Lapak Unggulan (Iklan)" dengan badge Bersponsor.`,
      createdAt: nowIso,
      read: false,
      linkTo: '/penjual/iklan',
    };

    setState((prev) => ({
      ...prev,
      adInvoices: prev.adInvoices.map((i) =>
        i.id === invoiceId
          ? {
              ...i,
              status: 'Lunas',
              paidAt: nowIso,
              paymentMethod,
              paymentRef,
            }
          : i
      ),
      stalls: prev.stalls.map((s) =>
        s.id === inv.stallId
          ? {
              ...s,
              isSponsored: true,
              sponsoredUntil,
              sponsoredPackageName: inv.packageName,
            }
          : s
      ),
      transactions: [newTx, ...prev.transactions],
      notifications: [sellerNotif, buyerNotif, ...prev.notifications],
    }));

    showToast(`Iklan aktif! ${inv.stallName} kini tampil di Lapak Unggulan.`);
  };

  const sendChatMessage = (
    stallId: string,
    text: string,
    sender: 'buyer' | 'seller' = 'buyer'
  ) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const stall = state.stalls.find((s) => s.id === stallId);
    const nowIso = new Date().toISOString();

    const userMsg: ChatMessage = {
      id: generateId('MSG'),
      stallId,
      sender,
      senderName:
        sender === 'buyer'
          ? state.buyerProfile.name
          : `${stall?.ownerName ?? 'Penjual'} (${stall?.name ?? ''})`,
      text: trimmed,
      timestamp: nowIso,
    };

    setState((prev) => ({
      ...prev,
      chats: {
        ...prev.chats,
        [stallId]: [...(prev.chats[stallId] ?? []), userMsg],
      },
    }));

    if (sender === 'buyer' && stall) {
      // Simulated fast seller auto-reply
      setTimeout(() => {
        const lower = trimmed.toLowerCase();
        let replyText = `Halo kak ${state.buyerProfile.name.split(' ')[0]}! Pesan sudah kami terima ya. Silakan langsung checkout PO dan pilih jadwal pick-up di ${stall.pickupPoint}.`;
        if (lower.includes('stok') || lower.includes('ada')) {
          replyText = `Halo kak! Stok PO hari ini masih aman dan fresh ya, kuota tertera di katalog lapak. Silakan langsung diorder sebelum kehabisan!`;
        } else if (lower.includes('jam') || lower.includes('ambil') || lower.includes('12')) {
          replyText = `Bisa banget kak! Silakan pilih slot jam pick-up yang tersedia saat checkout. Nanti saat status "Siap Diambil", langsung ke ${stall.pickupPoint} dengan PIN Pick-Up ya.`;
        } else if (lower.includes('titik') || lower.includes('lokasi') || lower.includes('dimana')) {
          replyText = `Titik pick-up kami persis di ${stall.pickupPoint}. Cari banner hijau Yahuud atau hubungi WA kami kalau sudah di lokasi ya kak!`;
        }

        const autoReply: ChatMessage = {
          id: generateId('MSG'),
          stallId,
          sender: 'seller',
          senderName: `${stall.ownerName} (${stall.name})`,
          text: replyText,
          timestamp: new Date().toISOString(),
        };

        setState((prev) => ({
          ...prev,
          chats: {
            ...prev.chats,
            [stallId]: [...(prev.chats[stallId] ?? []), autoReply],
          },
        }));
      }, 650);
    }
  };

  const openChatWithStall = (stallId: string) => {
    setActiveChatStallId(stallId);
  };

  const closeChat = () => {
    setActiveChatStallId(null);
  };

  const unreadCountForCurrentRole = useMemo(
    () =>
      state.notifications.filter(
        (n) => n.targetRole === state.role && !n.read
      ).length,
    [state.notifications, state.role]
  );

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.targetRole === prev.role ? { ...n, read: true } : n
      ),
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      role: 'buyer',
      buyerProfile: INITIAL_BUYER_PROFILE,
      stalls: INITIAL_STALLS,
      products: INITIAL_PRODUCTS,
      cart: [],
      orders: INITIAL_ORDERS,
      transactions: INITIAL_TRANSACTIONS,
      adInvoices: INITIAL_AD_INVOICES,
      chats: INITIAL_CHATS,
      notifications: INITIAL_NOTIFICATIONS,
    });
    showToast('Data demo berhasil direset ke kondisi awal', 'info');
  };

  return (
    <YahuudContext.Provider
      value={{
        role: state.role,
        setRole,
        switchRole,
        buyerProfile: state.buyerProfile,
        updateBuyerProfile,
        toggleSavedStall,
        stalls: state.stalls,
        sellerStall,
        updateSellerStall,
        toggleSellerOpenPO,
        products: state.products,
        addProduct,
        updateProduct,
        deleteProduct,
        cart: state.cart,
        cartStall,
        cartTotal,
        cartCount,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        orders: state.orders,
        placePreOrder,
        updateOrderStatus,
        rateOrder,
        transactions: state.transactions,
        adInvoices: state.adInvoices,
        createAdInvoice,
        payAdInvoice,
        chats: state.chats,
        sendChatMessage,
        notifications: state.notifications,
        unreadCountForCurrentRole,
        markAllNotificationsRead,
        searchQuery,
        setSearchQuery,
        isCartOpen,
        setIsCartOpen,
        activeChatStallId,
        openChatWithStall,
        closeChat,
        toast,
        showToast,
        resetDemoData,
      }}
    >
      {children}
    </YahuudContext.Provider>
  );
};

export function useYahuud(): YahuudContextValue {
  const ctx = useContext(YahuudContext);
  if (!ctx) {
    throw new Error('useYahuud must be used within YahuudProvider');
  }
  return ctx;
}
