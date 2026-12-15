# Shopend

A family-safe online store built for Bangladesh — designed around low-effort discovery, transparent pricing in Bangladeshi Taka (`৳`), and an interactive **Gift Finder**.

> **Project status:** **Frontend storefront prototype (sample data)** — `38%` overall progress (`48/126` tasks). Shoppers can browse products, filter, use the Gift Finder, manage a cart, and complete a sample Cash on Delivery checkout. The Django + PostgreSQL backend is planned next and has not been created yet.

---

## Highlights & Features

### Implemented (Frontend Storefront)

- **Interactive Gift Finder (`/gifts` & Home):** Recommends gifts based on 4 quick questions (*Who*, *Occasion*, *Interests*, and *Budget*, plus *Age* for children). Explains why each pick fits, offers a surprise pick, relaxes constraints gracefully with clear notes when nothing matches exactly, and encodes choices in shareable URLs.
- **Shop by Moment (`/moments`):** Curated situational collections tailored to local life — *Eid gifts*, *Load-shedding evenings*, *Monsoon tea time*, *A new home*, *Exam season*, and *Family game night*.
- **Search, Facets & Filtering (`/shop`, `/category/[slug]`):** Multi-word keyword search, category and attribute facet filters with live result counts, price bands, in-stock/on-sale toggles, sorting, and incremental pagination.
- **Honest Product Pages (`/product/[slug]`):** Variant selector with per-option stock and pricing, image gallery, *"Good for / Not ideal for"* guidance, product spec tables, related items, and OpenGraph metadata.
- **Cart & Slide-Over Drawer (`/cart`):** Persistent browser cart (`localStorage`) with stock-capped quantities, GSAP add-to-cart motion (respecting `prefers-reduced-motion`), and upfront delivery estimates (Inside Dhaka `৳70` · 1–2 days vs. Outside Dhaka `৳130` · 3–5 days).
- **Bangladesh-Ready Guest Checkout (`/checkout`, `/order`):** One-page Cash on Delivery checkout validated with React Hook Form + Zod across all **64 districts**, Bangladeshi mobile number normalization (`01XXXXXXXXX` / `+8801...`), and a gift-delivery warning for COD orders.
- **Sample Account Flows (`/login`, `/register`, `/forgot-password`, `/reset-password`):** Client-side session demo (`sessionStorage`) that pre-fills checkout details. Passwords are never stored or transmitted.
- **Theming & Typography:** Light and dark mode support, `Anek Bangla` variable font (supporting Latin, Bengali script, and `৳`), and local Taka number grouping (e.g., `৳1,25,000`).

### Sample Catalogue

The storefront currently ships with **38 sample products** across **4 launch categories**:

1. **Home & Kitchen** (`home-kitchen`)
2. **Electronics Accessories** (`electronics`)
3. **Beauty & Personal Care** (`beauty`)
4. **Toys & Gifts** (`toys-gifts`)

> Product data is defined in `frontend/src/data/catalogue.ts` and uses Unsplash image IDs (`frontend/src/lib/image-loader.ts`), so an internet connection is required to display sample photos.

---

## Tech Stack

### Current (`frontend/`)

| Layer | Technology |
| --- | --- |
| Framework | Next.js `16.5.1` (App Router, Turbopack, `cacheComponents`) |
| UI & Language | React `19.3.1`, TypeScript `5` |
| Styling & Primitives | Tailwind CSS `4.3.3`, Radix UI `1.8.4`, Lucide React |
| Animation | GSAP `3.15.1` (`@gsap/react`) |
| Forms & Validation | React Hook Form `7.93.0`, Zod `4.6.7` |
| Testing & Tooling | Vitest `5.1.2`, ESLint `10`, Prettier `3.10.3` |

### Planned (`backend/` — upcoming)

- **API & Admin:** Django, Django REST Framework + `drf-spectacular`, Django Unfold Admin
- **Database & Auth:** PostgreSQL (all monetary amounts stored as whole-number *poisha*), `django-allauth`
- **Async & Integrations:** Celery + Redis, TanStack Query + generated TypeScript API client, Docker Compose, GitHub Actions, Playwright

---

## Repository Structure

```text
e-commerce/
├── frontend/                   # Next.js storefront (active)
│   ├── src/
│   │   ├── app/                # App Router pages (/, /shop, /gifts, /moments, /product, /cart, /checkout, /order, auth)
│   │   ├── components/         # Shared UI components (header, hero, cards, gift finder, cart drawer, forms)
│   │   ├── data/               # Sample catalogue (38 products, 4 categories, 6 moments) & TypeScript types
│   │   └── lib/                # Search/filter engine, gift scoring, cart/order/account stores, Vitest suite
│   ├── next.config.ts
│   ├── package.json
│   └── README.md               # Frontend-specific notes
├── PROJECT_CONTEXT.md          # Detailed progress tracker and checklists (Frontend/Backend modules)
├── STRATEGY.md                 # Product strategy, business model, UX rules, and technical architecture
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** (LTS recommended) and **npm**

### Run Locally

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts (`frontend/`)

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle |
| `npm start` | Serve the production build |
| `npm test` | Run the Vitest unit test suite (`src/lib/shop.test.ts`) |
| `npm run lint` | Run ESLint checks |
| `npm run format` | Format `src/` with Prettier |

### Environment Variables

| Variable | Description | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used for OpenGraph & link-sharing metadata | `http://localhost:3000` |

---

## Architecture & Engineering Principles

Key rules documented in [STRATEGY.md](STRATEGY.md) and [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md):

1. **Server-Authoritative Commerce:** Once the Django backend is connected, all prices, stock reservations, delivery fees, and order totals will be calculated and enforced on the server — client values are never trusted.
2. **Whole-Number Money:** Prices are stored in *poisha* (`100 poisha = ৳1`) to avoid floating-point rounding errors.
3. **No Dark Patterns:** No fake countdowns, fabricated viewer counts, hidden fees, or forced account registration before checkout.
4. **Family-Safe Catalogue:** Strict category and moderation boundaries excluding restricted/adult/counterfeit goods.
5. **Mobile-First & Accessible:** Built for phones and slower connections first, with full keyboard navigation and reduced-motion support.

---

## Roadmap

Progress is tracked in [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md):

- **Phase 1 — Storefront (In Progress):** Core browsing, Gift Finder, Moments, search/filters, product pages, cart (`33/54` tasks done; frontend sample flows complete except API client integration).
- **Phase 2 — Selling:** Django backend foundation, PostgreSQL schema, safe stock reservation, real accounts, order history/tracking, and Cash on Delivery + online payments (bKash, Nagad, cards).
- **Phase 3 — Launch:** Real product photography/inventory, policy & help pages, Playwright E2E suite, WCAG 2.2 AA audit, error tracking, and production deployment.
- **Phase 4 — Delight:** Plain-language *"Ask to find"* search, gift wrap/hidden-price packing slips, wishlists, shared carts with voting, and verified buyer reviews.
