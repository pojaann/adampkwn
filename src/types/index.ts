export type UserRole = 'buyer' | 'seller';

export type CategoryName =
  | 'Makanan Berat'
  | 'Minuman & Kopi'
  | 'Camilan'
  | 'Jasa & Print'
  | 'ATK';

export type OrderStatus =
  | 'Menunggu Konfirmasi'
  | 'Diterima Penjual'
  | 'Sedang Disiapkan'
  | 'Siap Diambil (Pick-Up)'
  | 'Selesai';

export type PaymentMethod = 'QRIS' | 'GoPay' | 'OVO' | 'DANA' | 'ShopeePay';

export interface BuyerProfile {
  name: string;
  nim: string;
  email: string;
  phone: string;
  faculty: string;
  defaultPickupPreference: string;
  avatarInitials: string;
  savedStallIds: string[];
}

export interface Product {
  id: string;
  stallId: string;
  name: string;
  description: string;
  price: number;
  category: CategoryName;
  dailyQuota: number;
  remainingQuota: number;
  prepTimeMinutes: number;
  soldCount: number;
  isBestSeller: boolean;
  emoji: string;
  imageBg: string;
  isAvailable: boolean;
}

export interface Stall {
  id: string;
  name: string;
  ownerName: string;
  category: CategoryName;
  description: string;
  pickupPoint: string;
  pickupSlots: string[];
  rating: number;
  reviewCount: number;
  totalOrders: number;
  onTimeScore: number; // percentage e.g. 98
  isVerified: boolean;
  isOpenPO: boolean;
  isSponsored: boolean;
  sponsoredUntil?: string;
  sponsoredPackageName?: string;
  whatsappNumber: string;
  bannerEmoji: string;
  accentColor: string;
  operationalHours: string;
}

export interface CartItem {
  productId: string;
  stallId: string;
  name: string;
  price: number;
  quantity: number;
  emoji: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  emoji: string;
}

export interface Order {
  id: string;
  transactionId: string;
  stallId: string;
  stallName: string;
  pickupPoint: string;
  buyerId?: string;
  buyerName: string;
  buyerPhone: string;
  buyerFaculty: string;
  items: OrderItem[];
  totalAmount: number;
  pickupSlot: string;
  notes: string;
  paymentMethod: PaymentMethod;
  paymentRef: string;
  status: OrderStatus;
  pickupPin: string;
  createdAt: string;
  updatedAt: string;
  ratingGiven?: number;
}

export type TransactionType = 'Penjualan PO' | 'Biaya Iklan';

export interface TransactionRecord {
  id: string;
  type: TransactionType;
  stallId: string;
  stallName: string;
  title: string;
  description: string;
  amount: number; // positive for penjualan, stored positive with type distinguishing expense
  paymentMethod: PaymentMethod;
  paymentRef: string;
  status: 'Berhasil' | 'Lunas';
  createdAt: string;
  orderId?: string;
  invoiceId?: string;
}

export interface AdPackage {
  id: string;
  name: string;
  durationDays: number;
  durationLabel: string;
  price: number;
  benefits: string[];
  badgeLabel: string;
  popular?: boolean;
}

export interface AdInvoice {
  id: string;
  invoiceNumber: string;
  stallId: string;
  stallName: string;
  packageId: string;
  packageName: string;
  durationDays: number;
  amount: number;
  status: 'Menunggu Pembayaran' | 'Lunas';
  createdAt: string;
  paidAt?: string;
  paymentMethod?: PaymentMethod;
  paymentRef?: string;
}

export interface ChatMessage {
  id: string;
  stallId: string;
  sender: 'buyer' | 'seller';
  senderName: string;
  text: string;
  timestamp: string;
}

export interface AppNotification {
  id: string;
  targetRole: UserRole;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  linkTo?: string;
}
