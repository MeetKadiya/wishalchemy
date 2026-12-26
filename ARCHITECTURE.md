# WishAlchemy — Architecture

## High-Level Layers

- **`src/app/`** — Next.js App Router pages and REST route handlers (marketplace, template details, personalization editor, checkout, recipient `/w/[publicId]` experience, dashboard, admin, support, legal, SEO sitemap/robots).
- **`src/config/`** — Centralized brand config, tier specs, regional pricing definitions, occasion categories, music tracks, and Zod env validation.
- **`src/templates/`** — Configuration-driven catalog defining all 20 unique templates (`types.ts`, `catalog.ts`). Adding a template requires zero changes to auth, checkout, or publishing code.
- **`src/engine/`** — Reusable Three.js / React Three Fiber / Drei / GSAP 3D rendering engine:
  - `quality.ts` — WebGL capability detection & adaptive presets (`low`/`medium`/`high`).
  - `audio.ts` — Gesture-gated Web Audio music-box synthesizer.
  - `components/` — `CameraRig`, `ParticleField`, `PhotoFrame3D`.
  - `scenes/` — Distinct sculptural 3D compositions across Celebration, Romantic, Emotion, and Festival worlds.
  - `WishSceneCanvas.tsx` — Error boundary, visibility-pause, adaptive DPR, and HTML fallback host.
  - `HeroGiftScene.tsx` — Interactive cursor-parallax homepage gift scene.
- **`src/lib/`** — Pure shared utilities: `pricing.ts`, `validation.ts`, `text-fit.ts`, `photo-slots.ts`, `security.ts`, `utils.ts`.
- **`src/server/`** — Server-only integrations: `db.ts` (Prisma), `auth.ts` (Auth.js), `region.ts`, `payments.ts` (Razorpay/Stripe abstraction + idempotent webhook transactions), `media.ts` (Cloudinary signatures), `email.ts` (Resend).
- **`prisma/`** — Normalized PostgreSQL schema and idempotent seed script (`schema.prisma`, `seed.ts`).

## Security & Data Integrity

- Monetary amounts are always stored and validated server-side as integer minor currency units.
- Razorpay and Stripe webhooks verify HMAC signatures in constant time and process idempotently via `PaymentEvent.providerEventId`.
- Paid publishing strictly requires a `PurchaseEntitlement` row generated inside the verified payment transaction.
- Drafts, orders, receipts, and media deletion enforce Auth.js session ownership checks.
- Recipient pages emit `robots: { index: false, follow: false }` and generic Open Graph metadata by default.
