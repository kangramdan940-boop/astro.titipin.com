# Dokumentasi Lengkap — Titipin.com

## Status Project: ✅ MVP Frontend Complete

**Last build:** 18 pages, 0 errors, 676ms
**Tech:** Astro 6.4 + Tailwind CSS 4 + TypeScript

---

## Semua Halaman (18 Pages)

| Route | Fungsi | Status |
|-------|--------|--------|
| `/` | Landing page (hero, produk, cara order, keunggulan, CTA) | ✅ |
| `/katalog` | Katalog produk + filter kategori + tombol add to cart | ✅ |
| `/produk/[id]` | Detail produk (video, deskripsi, estimasi fee, cart + WA) | ✅ (8 produk) |
| `/cara-order` | Step-by-step cara order + kalkulator inline + S&K | ✅ |
| `/kalkulator` | Kalkulator jastip dedicated (pilih event dulu) | ✅ |
| `/faq` | FAQ accordion (4 kategori, 15 pertanyaan) | ✅ |
| `/login` | Login via WA OTP / Email OTP | ✅ |
| `/register` | Register (nama, WA, email → OTP) | ✅ |
| `/akun` | Dashboard customer (profil, stats, orders, quick actions) | ✅ |
| `/cart` | Keranjang (items, summary, checkout WA) | ✅ |
| `/orders` | Riwayat pesanan + filter status | ✅ |

---

## Semua Data JSON (10 files)

| File | Isi |
|------|-----|
| `products.json` | 8 produk (id, name, price, category, video, waMessage) |
| `categories.json` | 5 kategori (elektronik, fashion, skincare, rumah-tangga, umkm) |
| `faqs.json` | 4 section, 15 FAQ |
| `testimonials.json` | 3 testimoni |
| `site-config.json` | Config utama (WA, IG, pricing tiers, event, stats) |
| `steps.json` | 4 langkah cara order |
| `events.json` | 3 event (PRJ active, 2 upcoming) |
| `user.json` | Dummy user logged-in |
| `cart.json` | 2 dummy cart items |
| `orders.json` | 6 dummy orders (semua status) |

---

## Fitur UI yang Sudah Ada

### Global:
- [x] Navbar glassmorphism + active state
- [x] Icon cart + badge jumlah item (realtime update)
- [x] Avatar user (jika logged in)
- [x] Mobile hamburger menu + cart icon
- [x] Floating WhatsApp button
- [x] Loading bar saat navigasi
- [x] Fade-in animation on scroll
- [x] Toast notification saat add to cart
- [x] Footer
- [x] Background gradient glassmorphism

### Produk:
- [x] Product card dengan badge diskon + "🎥 Video"
- [x] Tombol "Keranjang" di setiap card
- [x] Filter kategori (di katalog)
- [x] Shimmer skeleton loading
- [x] Detail produk: video, harga, estimasi fee, add to cart, order WA

### Cart & Order:
- [x] Cart page: list items, qty control, summary, checkout WA
- [x] Orders page: filter tabs (semua/diproses/dibeli/packing/dikirim/selesai/batal)
- [x] Progress bar per order
- [x] Resi tracking info

### Auth:
- [x] Login (WA OTP / Email OTP tabs)
- [x] Register (nama, WA, email → OTP)
- [x] OTP input 6 digit (auto-focus)
- [x] Dashboard akun

### Tools:
- [x] Kalkulator jastip (pilih event → hitung)
- [x] Tabel fee

---

## ⚠️ Yang TERLEWAT / Perlu Ditambahkan (UI User)

### Penting (harus ada sebelum launch):

1. **Halaman 404 (Not Found)** — jika user akses URL yang salah
2. **Halaman produk kosong** — state "produk tidak ditemukan"
3. **Link "Lihat semua" di orders akun** — sudah link ke `/orders` ✅
4. **Logout flow** — belum ada tombol logout di akun
5. **Edit profil** — user belum bisa edit nama/alamat

### Nice to have (bisa nanti):

6. **Wishlist/Favorit** — simpan produk yang diinginkan
7. **Notifikasi** — bell icon untuk update order
8. **Search bar** — cari produk di katalog
9. **Halaman Tentang Kami** — trust building
10. **Syarat & Ketentuan** — halaman legal terpisah

---

## Data JSON yang KURANG (perlu ditambahkan):

| File yang perlu dibuat | Isi |
|------------------------|-----|
| `notifications.json` | Dummy notifikasi (order update, promo) |
| `addresses.json` | Alamat pengiriman user |
| `payment-methods.json` | Metode pembayaran tersedia |

---

## Commands

```bash
cd /Applications/XAMPP/xamppfiles/htdocs/titipin.com

npm run dev       # Dev → localhost:4321
npm run build     # Build static → dist/
npm run preview   # Preview build result

# Deploy: upload isi folder dist/ ke hosting
```

---

## Struktur Final

```
src/
├── layouts/
│   └── Layout.astro              ← Navbar, footer, toast, cart system, loader
├── pages/
│   ├── index.astro               ← Homepage
│   ├── katalog.astro             ← Katalog + filter + shimmer
│   ├── produk/[id].astro         ← Detail produk (video, cart, WA)
│   ├── cara-order.astro          ← Steps + kalkulator + S&K
│   ├── kalkulator.astro          ← Kalkulator dedicated (pilih event)
│   ├── faq.astro                 ← FAQ accordion
│   ├── login.astro               ← Login (WA/Email OTP)
│   ├── register.astro            ← Register (nama, WA, email)
│   ├── akun.astro                ← Dashboard customer
│   ├── cart.astro                ← Keranjang belanja
│   └── orders.astro              ← Riwayat pesanan
├── components/
│   ├── ProductCard.astro         ← Card produk + add to cart
│   └── ProductSkeleton.astro     ← Shimmer loading
├── data/
│   ├── products.ts               ← Types + imports + helpers
│   └── dummy/                    ← 10 file JSON data
└── styles/
    └── global.css                ← Tailwind + glass + animations
```

---

## Cara Ganti Nomor WA

Edit `src/data/dummy/site-config.json` → field `waNumber`. Semua halaman otomatis pakai nomor baru setelah rebuild.

## Cara Tambah Produk

Edit `src/data/dummy/products.json` → tambah object baru. Halaman detail otomatis ter-generate.

## Cara Tambah Event

Edit `src/data/dummy/events.json` → tambah object baru. Muncul di kalkulator.
