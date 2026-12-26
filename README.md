# WishAlchemy

Transform feelings into magic. **Don't just wish. Create magic.**

Proposed domain: `https://wishalchemy.pages.dev`

WishAlchemy is a magical digital wishing website marketplace built with **Next.js (App Router)**, **React 19**, **TypeScript (strict)**, **Tailwind CSS v4**, **Three.js / React Three Fiber / Drei / GSAP**, **PostgreSQL + Prisma ORM** (compatible with Supabase Free), **Auth.js**, **Razorpay** (INR), **Stripe/PayPal-ready payment abstraction** (USD), **Cloudinary** signed uploads, and **Resend**.

## Key Features

- **20 unique interactive 3D wishing templates** across Birthday, Love, Proposal, Apology, Christmas, New Year, Diwali, Valentine's Day, Anniversary, Friendship, Thank You, Congratulations, and I Miss You.
- **Configuration-driven 3D engine** with adaptive quality (`auto` / `low` / `medium` / `high`), tab-visibility pausing, WebGL fallback, procedural music-box Web Audio synth, and dynamic 3D photo frames.
- **Personalization editor** with live 3D preview, Undo/Redo stack, drag-and-drop validated photo uploads, reordering, accent swatches, music picker, mobile viewport toggle, and draft saving.
- **Server-enforced regional pricing** in integer minor currency units:
  - India (INR): Standard ₹50 (`5000` paise), Premium ₹75 (`7500` paise), Cinematic ₹100 (`10000` paise).
  - International (USD): Standard $5 (`500` cents), Premium $8 (`800` cents), Cinematic $10 (`1000` cents).
- **Secure publishing & recipient experience** with high-entropy `/w/[publicId]` routes, QR code generation (`/api/w/[publicId]/qr`), `noindex` privacy defaults, optional password protection, scheduled reveals, and expiration handling.
- **Customer & Admin dashboards** backed by PostgreSQL + Prisma with audit logging, coupons, receipts, and configurable hosting policies.

## Local Setup

1. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
2. Copy `.env.example` to `.env` and fill in your credentials (`DATABASE_URL`, `AUTH_SECRET`, Razorpay/Stripe sandbox keys, Cloudinary, Resend).
3. Generate Prisma client, push schema, and seed the 20 templates:
   ```bash
   npx prisma generate
   npx prisma db push
   npx tsx prisma/seed.ts
   ```
4. Run development server:
   ```bash
   npm run dev
   ```
5. Run automated tests, lint, typecheck, and production build:
   ```bash
   npx vitest run
   npm run lint
   npx tsc --noEmit
   npm run build
   ```
