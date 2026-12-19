# Yahuud 🚀

> **Yakin dan Aman Hadirkan Usaha Unggulan Digital**

**Yahuud** adalah prototipe aplikasi web *hyperlocal marketplace* untuk memberdayakan Usaha Mikro, Kecil, dan Menengah (UMKM) di sekitar kampus. Aplikasi ini mempermudah transaksi antara mahasiswa/warga kampus (pembeli) dan pelaku usaha lokal (penjual) melalui sistem **Pre-Order (PO)**, pengambilan mandiri (**Self Pick-Up**), dan **integrasi pembayaran digital**.

![Status](https://img.shields.io/badge/status-prototype-059669?style=flat-square)
![Bahasa](https://img.shields.io/badge/bahasa-Indonesia-F59E0B?style=flat-square)
![Platform](https://img.shields.io/badge/platform-Web%20Responsif-334155?style=flat-square)

---

## ✨ Fitur Utama

1. **Dual Akun (Pembeli & Penjual):** Sistem peralihan peran (*role switcher*) untuk mengelola profil pengguna/pembeli maupun profil pengusaha/penjual dalam satu antarmuka.
2. **Profil Penjual:** Identitas pemilik usaha, status verifikasi UMKM kampus, rating, total pesanan, dan lokasi titik *pick-up*.
3. **Lapak / Toko Penjual:** Halaman katalog khusus per toko yang menampilkan menu *pre-order*, sisa kuota PO harian, dan estimasi waktu penyiapan.
4. **Pencarian, Rekomendasi, Filter & Kategori:** Pencarian produk/lapak secara langsung, bagian rekomendasi unggulan, serta filter berdasarkan kategori (*Makanan Berat, Minuman & Kopi, Camilan, Jasa & Print, ATK*), harga, rating, dan jadwal *pick-up*.
5. **Leaderboard & Best Seller:** Peringkat lapak terbaik sekitar kampus berdasarkan performa penyelesaian pesanan, rating, dan ketepatan waktu *pick-up*, dilengkapi penanda *Best Seller* pada produk terlaris.
6. **Sistem Iklan Berbasis Billing:** Fitur promosi lapak (*Lapak Unggulan*) bagi penjual dengan mekanisme penagihan (*billing*) ke penyedia layanan Yahuud—lengkap dengan pilihan paket iklan, pembuatan tagihan, pembayaran digital, dan aktivasi slot iklan.
7. **Input Payment (Pembayaran Digital):** Alur pembayaran *checkout* yang mendukung simulasi QRIS, *e-wallet*, serta unggah/input bukti pembayaran.
8. **Pencatatan Transaksi:** Log otomatis untuk riwayat transaksi dan struk digital pembeli, serta buku kas penjual (pendapatan kotor, biaya iklan, dan pendapatan bersih).
9. **Progress & Status Pesanan:** Pelacakan pesanan 5 tahap secara terintegrasi dari penjual ke pembeli:
   - `Menunggu Konfirmasi` → `Diterima Penjual` → `Sedang Disiapkan` → `Siap Diambil (Pick-Up)` → `Selesai`.
10. **Hubungi Penjual:** Fitur komunikasi langsung antara pembeli dan penjual melalui jendela *chat* dalam aplikasi (dengan *template* pesan cepat) serta opsi pengalihan ke WhatsApp.
11. **Antarmuka Responsif (Desktop & Mobile):**
    - **Desktop:** *Sidebar* tetap di kiri, *breadcrumbs* dinamis, serta *search box* dan akses profil di bilah atas.
    - **Mobile:** *Sidebar* tersembunyi yang dibuka lewat **hamburger menu** di kiri atas, dengan **search bar** di tengah atas dan **logo profil akun** di kanan atas.

---

## 🔄 Alur Transaksi Pre-Order & Pick-Up

1. **Eksplorasi:** Pembeli mencari produk/lapak melalui kotak pencarian, kategori, rekomendasi, atau *leaderboard*.
2. **Pre-Order & Jadwal Ambil:** Pembeli menambahkan item ke keranjang dan memilih jadwal *pick-up* di titik pengambilan kampus.
3. **Input Payment:** Pembeli menyelesaikan pembayaran digital (QRIS / *e-wallet*) dan mengisi referensi/bukti pembayaran.
4. **Pemrosesan Penjual:** Penjual menerima pesanan melalui *Mode Penjual* dan memperbarui status progres secara bertahap hingga `Siap Diambil`.
5. **Pengambilan & Pencatatan:** Pembeli mengambil pesanan menggunakan kode/PIN *pick-up*, status berubah menjadi `Selesai`, dan transaksi tercatat otomatis pada riwayat pembeli maupun buku kas penjual.

---

## 🛠️ Teknologi & Arsitektur

- **Antarmuka:** React / TypeScript & Tailwind CSS *(sesuaikan dengan `package.json` jika menggunakan Next.js atau Vite)*
- **Ikon:** Lucide React
- **Penyimpanan Prototipe:** State sisi klien (`localStorage` + data awal simulasi pada `seedData.ts`) sehingga seluruh alur bisa diuji tanpa memerlukan API key eksternal.

---

## 💻 Cara Menjalankan secara Lokal

1. **Clone repositori:**
   ```bash
   git clone [https://github.com/rimuu0/yahuud-prototype.git](https://github.com/rimuu0/yahuud-prototype.git)
   cd yahuud-prototype
   ```

2. **Install dependensi:**
   ```bash
   npm install
   ```

3. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```

4. **Buka di browser:**
   Akses alamat lokal yang tampil di terminal (umumnya `http://localhost:5173` untuk Vite atau `http://localhost:3000` untuk Next.js).

> **Catatan Uji Coba:** Gunakan menu profil atau *sidebar* untuk berpindah antara **Mode Pembeli** dan **Mode Penjual** guna menguji perubahan status pesanan, pencatatan buku kas, serta aktivasi *billing* iklan secara langsung.

---

## 👥 Anggota Kelompok (5 Orang)

Proyek ini dikembangkan secara kolaboratif oleh kelompok beranggotakan **5 orang**:

| No | Nama Lengkap | NIM | Peran / Kontribusi | GitHub |
| :-: | :--- | :--- | :--- | :--- |
| 1 | *(Isi Nama Anggota 1)* | *(Isi NIM)* | Ketua Kelompok & Arsitektur Proyek / State Management | [@rimuu0](https://github.com/rimuu0) |
| 2 | *(Isi Nama Anggota 2)* | *(Isi NIM)* | UI/UX & Layout Responsif (Desktop Sidebar / Mobile Drawer) | [@username2](https://github.com/username2) |
| 3 | *(Isi Nama Anggota 3)* | *(Isi NIM)* | Modul Pembeli (Pencarian, Filter, Rekomendasi, Leaderboard & Best Seller) | [@username3](https://github.com/username3) |
| 4 | *(Isi Nama Anggota 4)* | *(Isi NIM)* | Modul Penjual (Profil, Lapak, Progress Pesanan & Hubungi Penjual) | [@username4](https://github.com/username4) |
| 5 | *(Isi Nama Anggota 5)* | *(Isi NIM)* | Modul Transaksi (Input Payment, Pencatatan Transaksi, Billing Iklan) & QA | [@username5](https://github.com/username5) |

---

## 🎓 Konteks Proyek

Prototipe ini dibuat sebagai proyek kelompok pada **Program Studi Teknik Informatika, UIN Syarif Hidayatullah Jakarta (2026)** untuk tujuan akademik dan pengembangan purwarupa aplikasi.

## 📝 Lisensi

Dikembangkan untuk keperluan pendidikan dan demonstrasi prototipe. Silakan sesuaikan lisensi proyek (misalnya MIT License) jika repositori dibuka untuk publik.