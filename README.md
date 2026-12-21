# Swiggy MessPass

> **"One Pass. Multiple Messes. Your Choice Every Day."**

Swiggy MessPass is a full-stack food-tech prototype combining flexible mess & tiffin subscription mechanics with a modern Swiggy-inspired interface for college students, hostel residents, and PG residents.

Instead of locking students into one mess for an entire month, MessPass lets students subscribe to meal credits and dine across multiple verified kitchens around campus—reserving slots ahead, swapping messes, skipping unused meals to retain credits, and redeeming meals with a single-use digital QR pass.

---

## Key Features

### Student Experience
- **Campus Hub Discovery**: Switch between campus hubs including **MITAOE Campus, Alandi, Pune** (Dehu Phata, Vishweshwar Nagar, Alandi-Moshi Road) and **Kothrud & MIT-WPU Campus, Pune**.
- **Explore & Campus Map View**: Search messes or dishes, filter by distance, rating, cuisine, Veg/Non-Veg, price, and live lunch/dinner slot availability, with a Grid / Interactive Campus Map toggle.
- **Mess Details & Weekly Menus**: View FSSAI verification, kitchen hygiene scores, student reviews, Breakfast/Lunch/Evening Snacks/Dinner tabs, and weekly menu rotation.
- **Flexible Subscriptions**: Weekly Pass, Monthly Pass, and an interactive Custom Pass builder (demo pricing) with promo code support (`CAMPUS50`, `FIRSTPASS`).
- **My Subscription Dashboard**: 7-day Breakfast/Lunch/Dinner calendar with **Swap Meal**, **Skip Meal** (credit-save policy), **Reserve**, **Cancel**, and **Smart Demand Distribution** rewards.
- **Meal Reservation & Waitlist**: Live seat capacity tracking per meal slot with cutoff deadlines and waitlist support when a mess reaches full capacity.
- **Digital QR Meal Pass & Ratings**: Deterministic SVG QR pass with simulated counter scan verification (blocks duplicate redemptions) and post-meal star ratings/reviews.
- **Payment Checkout & Wallet**: Simulated checkout supporting UPI, Credit/Debit Cards, NetBanking, MessPass Wallet balance, saved payment methods, and itemized transaction receipts.
- **Mobile-First + Mobile View Toggle**: Sticky mobile bottom navigation bar and a **Mobile View** toggle in the header to preview the `390×844` mobile app experience directly on desktop.

### Mess Partner Portal (`/partner`)
- Dedicated merchant sidebar with kitchen switcher.
- Live reservations & one-click counter QR verification.
- Menu management (add dishes, edit prices, toggle availability).
- Independent Breakfast/Lunch/Snacks/Dinner capacity & cutoff controls.
- 7-day demand forecasting and prep quantity analytics.

### Admin Operations Console (`/admin`)
- Platform KPIs, subscription mix, and kitchen hygiene compliance.
- Pending merchant verification queue (FSSAI & hygiene audit approval).
- Searchable Mess, Student, and live Reservation directory.
- Food quality reports, student support tickets, and refund request management.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Lucide React
- **Backend**: Node.js + Express REST API (`server/index.mjs`) with JSON file persistence (`server/db.json`, auto-seeded from `server/seedData.mjs`)

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run both Backend API and Frontend Dev Server
```bash
npm run dev
```
- **Frontend (Vite)**: `http://localhost:5173`
- **Backend API (Express)**: `http://localhost:4000` (proxied at `/api/*`)

### 3. Build & Lint
```bash
npm run build
npm run lint
```

---

## API Overview

| Endpoint | Description |
| --- | --- |
| `GET /api/health` | API health check |
| `GET /api/state` | Fetch full persisted application state |
| `POST /api/auth/login` / `logout` | Simulated Student / Partner / Admin session |
| `POST /api/subscriptions/checkout` | Checkout Weekly / Monthly / Custom pass with promo & payment method |
| `POST /api/wallet/topup` | Add balance to wallet |
| `POST /api/payment-methods` | Save UPI ID or Card |
| `POST /api/reservations` | Reserve meal slot or join waitlist |
| `POST /api/reservations/:id/swap` | Swap reservation to another mess |
| `POST /api/reservations/:id/skip` | Skip meal before cutoff and restore credit |
| `POST /api/reservations/:id/redeem` | Verify QR token (prevents duplicate redemption) |
| `POST /api/reservations/:id/review` | Submit rating & review for redeemed meal |
| `POST /api/complaints` | Submit student quality/support ticket to Admin |
| `POST /api/demo/reset` | Reset `server/db.json` back to initial seed data |

---

> **Prototype Note**: Authentication, payment gateways, campus map coordinates, and QR counter scanning are simulated locally for demonstration purposes.
