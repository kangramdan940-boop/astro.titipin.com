# Session Context — Titipin.com

## Project Summary

Jasa titip belanja oleh pemilik jajanemas.com (30M dalam 5 bulan). PRJ Jakarta Fair 2026 (11 Jun – 12 Jul) sebagai starting point. Domain: titipin.com.

## Tech: Astro 6.4 + Tailwind 4 + TypeScript

Path: `/Applications/XAMPP/xamppfiles/htdocs/titipin.com`

## Pages (19 total, 0 errors)

| Route | File |
|-------|------|
| `/` | index.astro — Landing |
| `/katalog` | katalog.astro — Filter + add to cart |
| `/produk/[id]` | produk/[id].astro — Detail + video + cart + WA (8 produk) |
| `/cara-order` | cara-order.astro — Steps + kalkulator inline |
| `/kalkulator` | kalkulator.astro — Pilih event → hitung fee |
| `/faq` | faq.astro — 4 kategori accordion |
| `/login` | login.astro — WA/Email OTP |
| `/register` | register.astro — Nama + WA + Email → OTP |
| `/akun` | akun.astro — Dashboard (stats, orders, quick actions) |
| `/cart` | cart.astro — Keranjang + checkout WA |
| `/orders` | orders.astro — Riwayat + filter status |
| `/404` | 404.astro — Not found |

## Data JSON (13 files in src/data/dummy/)

products, categories, faqs, testimonials, site-config, steps, events, user, cart, orders, notifications, addresses, payment-methods

## UI Features Done

- Glassmorphism background + glass cards
- Navbar active state, cart badge (localStorage realtime)
- Add to cart (button feedback + toast notification)
- Shimmer skeleton loading
- Loading bar page transitions
- Fade-in scroll animations
- OTP input auto-focus
- Order progress bars + status filter tabs
- Responsive mobile-first
- Floating WA button

## Design

- Background: fixed gradient soft red (`#FFF5F5` → `#FFFFFF` → `#FFF0F0`)
- Cards: glass (rgba white 60% + blur 20px)
- Primary: `#E52019` (merah logo)
- Primary dark: `#C41A14`
- Secondary: `#1A1A1A` (hitam)
- Accent: `#FF8A80` (merah muda)
- Font: Inter (web) / system (mobile), Bellavine (logo only)
- Logo: shopping bag icon + "titipin" logotype (red)
- Navbar: glass-strong (80% white + blur 24px) + logo image

## WA Number

All pages use `siteConfig.waNumber` from `site-config.json` (currently placeholder `62812126357645`)

## Missing (for next session)

- [ ] Products/katalog page — masih dari static JSON (belum fetch API). Ini by design karena Astro SSG butuh data at build time. Untuk dynamic, perlu switch ke SSR mode atau client-side fetch.
- [ ] Search bar di katalog
- [ ] Halaman Tentang Kami
- [ ] Halaman Syarat & Ketentuan
- [ ] Wishlist/Favorit feature
- [ ] Real images (replace emoji placeholders)
- [ ] Real video URLs
- [ ] Deploy to hosting

## Integration Status (Frontend ↔ API)

| Feature | Frontend | API | Connected |
|---------|----------|-----|-----------|
| Login (PIN) | /login | POST /auth/login | ✅ |
| Register (PIN) | /register | POST /auth/register | ✅ |
| Logout | /akun | POST /auth/logout | ✅ |
| Dashboard | /akun | GET /user/profile + /cart + /orders | ✅ |
| Cart (view) | /cart | GET /api/cart | ✅ (hybrid) |
| Cart (add) | ProductCard + detail | POST /api/cart | ✅ |
| Cart (update/remove) | /cart | PUT/DELETE /api/cart/:id | ✅ |
| Orders list | /orders | GET /api/orders?status= | ✅ |
| Products (katalog) | /katalog | Static JSON (SSG) | ⚠️ Static |
| Product detail | /produk/[id] | Static JSON (SSG) | ⚠️ Static |
| Kalkulator events | /kalkulator | Static JSON (SSG) | ⚠️ Static |

Note: Halaman produk/katalog tetap static (SSG) karena data produk jarang berubah. Rebuild saat ada produk baru. Jika mau realtime, switch Astro ke SSR mode.

## Commands

```bash
cd /Applications/XAMPP/xamppfiles/htdocs/titipin.com
npm run dev     # localhost:4321
npm run build   # static output → dist/

cd /Applications/XAMPP/xamppfiles/htdocs/api.titipin.com
php artisan serve --port=8001   # API + Admin dashboard
```

## Mobile App (React Native Expo) ✅ Base Done

**Path:** `/Applications/XAMPP/xamppfiles/htdocs/mobile.titipin.com`
**Tech:** Expo SDK 56 + React Native 0.85 + TypeScript + Expo Router

### Screens Built:
| Screen | File | Status |
|--------|------|--------|
| Home | `app/(tabs)/index.tsx` | ✅ Products + Event banner |
| Katalog | `app/(tabs)/katalog.tsx` | ✅ Search + Category filter |
| Cart | `app/(tabs)/cart.tsx` | ✅ CRUD + WA Checkout |
| Orders | `app/(tabs)/orders.tsx` | ✅ Status filter tabs |
| Akun | `app/(tabs)/akun.tsx` | ✅ Profile + Logout |
| Login | `app/login.tsx` | ✅ PIN 6 digit |
| Register | `app/register.tsx` | ✅ Name + Phone + PIN |
| Product Detail | `app/produk/[slug].tsx` | ✅ Image + Add cart + WA |

### Architecture:
- **Services:** `services/api.ts` — full API client (auth, products, cart, orders, user)
- **Auth:** `contexts/AuthContext.tsx` — login/register/logout + SecureStore token
- **Types:** `types/index.ts` — Product, Cart, Order, User, etc.
- **Components:** GlassCard (expo-blur), GradientBackground (expo-linear-gradient), ProductCard

### Dependencies Added:
- expo-secure-store (token storage)
- expo-blur (glassmorphism cards)
- expo-linear-gradient (background)
- expo-image (optimized images)
- @expo/vector-icons (Ionicons)

### API Connection:
- Auth: POST /auth/login, /auth/register, /auth/logout → ✅
- Products: GET /products, /products/{slug} → ✅
- Categories: GET /categories → ✅
- Events: GET /events → ✅
- Cart: GET/POST/PUT/DELETE /cart → ✅
- Orders: GET /orders → ✅

### Style:
- Glassmorphism (expo-blur) + gradient pastel background — matches web
- Colors: cyan-500 primary, amber secondary, violet accent
- Rounded corners, glass cards

### Commands:
```bash
cd /Applications/XAMPP/xamppfiles/htdocs/mobile.titipin.com
npm start           # Expo dev server
npm run ios         # iOS simulator
npm run android     # Android emulator
```

### Missing (Mobile):
- [ ] Kalkulator jastip screen
- [ ] Video player di product detail
- [ ] Push notifications
- [ ] Wishlist feature
- [ ] Address management screen
- [ ] Order detail screen
- [ ] Pull-to-refresh pada semua list
- [ ] Offline mode / cache
- [ ] Real images (still using API URLs)
- [ ] App icon & splash screen design
