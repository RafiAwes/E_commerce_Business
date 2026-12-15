# Shopend: project context

Last updated: 16 December 2026

This is the working record of the project: what it is, what's done and what's next. The reasoning behind the decisions is in [STRATEGY.md](STRATEGY.md).

## 1. Current status

**Stage:** the storefront works with sample data, from browsing to a sample cash-on-delivery order. It isn't connected to a backend yet, so no real orders can be placed.

**Next up:** review the shop and note any changes. Then finish the sample account screens, starting with profile and saved addresses (F7), or start the Django backend (B1 and B2).

| Area | Done | Total | Score |
|---|---:|---:|---:|
| Planning and setup | 10 | 18 | 56% |
| Frontend | 38 | 57 | 67% |
| Backend | 0 | 51 | 0% |
| **Whole project** | **48** | **126** | **38%** |

| Phase | Done | Total | Score |
|---|---:|---:|---:|
| Planning and setup | 10 | 18 | 56% |
| 1. Storefront | 33 | 54 | 61% |
| 2. Selling | 5 | 32 | 16% |
| 3. Launch | 0 | 12 | 0% |
| 4. Delight | 0 | 10 | 0% |

Score = finished tasks ÷ total tasks. Every task counts equally, so the score shows progress through the list, not hours of work left.

## 2. Project details

| | |
|---|---|
| **Goal** | A family-safe online store that is easy to use and enjoyable to browse |
| **Products** | All everyday categories; no adult, censored or otherwise restricted goods |
| **Brand name** | Decided: Shopend |
| **Launch country** | Decided: Bangladesh, with prices in taka (৳) |
| **Business model** | Decided: we are the only seller for now |
| **Payment** | Decided: cash on delivery. Proposed for later: bKash, Nagad and cards |
| **Main feature** | Built: gift finder, based on your idea of helping people find gifts |
| **Build order** | Decided: frontend first, with sample data, images and assets |
| **Visual style** | Built for review: modern and clean, with real photos, a neutral background, bottle green for actions and red for sale prices. Replaced the first illustrated style, which looked childish |
| **Site language** | Built in English; Bangla later. The fonts already include Bangla letters |
| **Launch categories** | Built for review: Home & Kitchen, Electronics Accessories, Beauty & Personal Care, Toys & Gifts |
| **Core stack** | Decided: Next.js with TypeScript, and Django |
| **Additional stack** | Frontend: Tailwind CSS, GSAP, Radix UI, React Hook Form and Zod. Backend extras are still proposed |

### How it fits together

```text
Shopper → frontend (Next.js) → REST API → backend (Django) → PostgreSQL
Staff   → Django admin ─────────────────→ backend (Django) → PostgreSQL
```

```text
e-commerce/
  frontend/            Next.js: everything shoppers see
  backend/             Django: data, rules, API and admin
  PROJECT_CONTEXT.md   this file
  STRATEGY.md          decisions and reasons
```

The `backend` folder doesn't exist yet. To run the shop, see [frontend/README.md](frontend/README.md).

### Rules that always apply

- Django calculates prices, totals and stock; the browser's numbers are never trusted.
- Next.js never connects to the database directly.
- Money is stored as whole numbers in the smallest currency unit.
- An online order is paid only after the payment provider confirms it; a cash order only after the courier reports the cash collected.
- Sample content never includes invented customer reviews or images copied from other shops.
- Passwords and keys stay out of Git.
- Every screen works on a phone and with a keyboard.
- No fake urgency, hidden fees or forced accounts.

## 3. Planning and setup

### Planning (10/12)

- [x] P1 Write the strategy
- [x] P2 Choose the core stack
- [x] P3 Create the project context file
- [x] P4 Confirm the business model
- [ ] P5 Confirm the additional stack
- [x] P6 Choose the brand name
- [x] P7 Choose the launch country
- [ ] P8 Decide the product source and budget
- [x] P9 Confirm the launch categories
- [x] P10 Choose the visual style and site language
- [x] P11 Approve the gift finder plan
- [x] P12 Approve the sample product and image plan

### Setup (0/6)

- [ ] S1 Install Node.js, Python and Git
- [ ] S2 Create the Git repository and ignore rules
- [ ] S3 Run PostgreSQL with Docker Compose
- [ ] S4 Add example environment files
- [ ] S5 Write a README with run instructions
- [ ] S6 Run tests automatically with GitHub Actions

## 4. Frontend modules (Next.js)

| Module | Phase | Done | Score |
|---|---|---:|---:|
| F1 Foundation and design system | 1 | 10/11 | 91% |
| F2 Home and discovery | 1 | 4/4 | 100% |
| F3 Search and filters | 1 | 5/5 | 100% |
| F4 Product page | 1 | 6/6 | 100% |
| F5 Cart | 1 | 4/4 | 100% |
| F6 Checkout | 2 | 4/6 | 67% |
| F7 Accounts and orders | 2 | 1/5 | 20% |
| F8 Signature features | 4 | 0/6 | 0% |
| F9 Quality and launch | 3 | 0/6 | 0% |
| F10 Gift finder | 1 | 4/4 | 100% |

### F1 Foundation and design system

- [x] F1.1 Create the Next.js project with TypeScript
- [x] F1.2 Set up Tailwind CSS, Radix UI and GSAP
- [x] F1.3 Define colours, type and spacing
- [x] F1.4 Light and dark themes
- [x] F1.5 Header, footer and mobile navigation
- [ ] F1.6 Generated API client with TanStack Query
- [x] F1.7 Loading, empty and error states
- [x] F1.8 ESLint, Prettier and Vitest
- [x] F1.9 Sample products, shaped like the future API
- [x] F1.10 Shopend logo, icons and moment banners
- [x] F1.11 Sample product photos (Unsplash, until we have our own)

### F2 Home and discovery

- [x] F2.1 Home page
- [x] F2.2 Category pages
- [x] F2.3 Product card
- [x] F2.4 Simple "Shop by moment" pages

### F3 Search and filters

- [x] F3.1 Search box with suggestions
- [x] F3.2 Results page
- [x] F3.3 Category filters with result counts
- [x] F3.4 Sorting, and a "Show more" button for long lists
- [x] F3.5 Helpful no-results page

### F4 Product page

- [x] F4.1 Image gallery
- [x] F4.2 Option picker with price and stock
- [x] F4.3 "Good for / Not ideal for" summary
- [x] F4.4 Product details table
- [x] F4.5 Related products
- [x] F4.6 Search engine and link-sharing details

### F5 Cart

- [x] F5.1 Cart drawer and cart page
- [x] F5.2 Change quantity and remove items
- [x] F5.3 Clear totals and stock messages
- [x] F5.4 Add-to-cart animation, with a reduced-motion version

### F6 Checkout

- [x] F6.1 One-page guest checkout
- [x] F6.2 Address and delivery choices with full cost
- [ ] F6.3 Handoff to the online payment provider
- [x] F6.4 Order confirmation page
- [ ] F6.5 Recovery from failed payments
- [x] F6.6 Cash on delivery, with a warning when the order is a gift

### F7 Accounts and orders

- [x] F7.1 Sign up, sign in and password reset (sample accounts; real ones need B8.1)
- [ ] F7.2 Profile and saved addresses
- [ ] F7.3 Order history and reorder
- [ ] F7.4 Order tracking page
- [ ] F7.5 Cancellation and return requests

### F8 Signature features

- [ ] F8.1 Ask to find
- [ ] F8.2 Gift note, wrapping and hidden prices
- [ ] F8.3 Wishlists
- [ ] F8.4 Shared carts with voting
- [ ] F8.5 Reviews from verified buyers
- [ ] F8.6 Full "Shop by moment" experience

### F9 Quality and launch

- [ ] F9.1 Accessibility check (WCAG 2.2 AA)
- [ ] F9.2 Speed check: main content within 2.5 seconds
- [ ] F9.3 Playwright test of the full buying journey
- [ ] F9.4 Policy, contact and help pages
- [ ] F9.5 Analytics with consent
- [ ] F9.6 Error tracking

### F10 Gift finder

- [x] F10.1 Gift questions on the home page and its own page
- [x] F10.2 Ranked picks with a plain reason for each
- [x] F10.3 Change any answer, and share the choices by link
- [x] F10.4 Closest options when nothing fits exactly

## 5. Backend modules (Django)

| Module | Phase | Done | Score |
|---|---|---:|---:|
| B1 Foundation | 1 | 0/6 | 0% |
| B2 Catalogue | 1 | 0/8 | 0% |
| B3 Search | 1 | 0/3 | 0% |
| B4 Product safety | 2 | 0/3 | 0% |
| B5 Cart | 1 | 0/3 | 0% |
| B6 Admin panel | 2 | 0/4 | 0% |
| B7 Checkout and payments | 2 | 0/6 | 0% |
| B8 Accounts and orders | 2 | 0/5 | 0% |
| B9 Background jobs and email | 2 | 0/3 | 0% |
| B10 Signature features | 4 | 0/4 | 0% |
| B11 Launch and operations | 3 | 0/6 | 0% |

### B1 Foundation

- [ ] B1.1 Create the Django project with development and production settings
- [ ] B1.2 Connect PostgreSQL
- [ ] B1.3 Custom user model, before the first migration
- [ ] B1.4 REST API with automatic documentation
- [ ] B1.5 Secure connection rules for the frontend (CORS and CSRF)
- [ ] B1.6 pytest and Ruff

### B2 Catalogue

- [ ] B2.1 Seller model, with one seller at launch
- [ ] B2.2 Categories with their own product details
- [ ] B2.3 Products, options, stock and images
- [ ] B2.4 Moments
- [ ] B2.5 Catalogue API
- [ ] B2.6 Basic product admin
- [ ] B2.7 Command that loads sample products
- [ ] B2.8 Gift tags and gift finder API

### B3 Search

- [ ] B3.1 PostgreSQL text search
- [ ] B3.2 Filters, sorting and result counts
- [ ] B3.3 Search suggestions

### B4 Product safety

- [ ] B4.1 Banned-word checks when products are saved
- [ ] B4.2 Keep flagged products hidden
- [ ] B4.3 Admin review and approval queue

### B5 Cart

- [ ] B5.1 Guest cart API
- [ ] B5.2 Totals calculated on the server
- [ ] B5.3 Stock and price checks

### B6 Admin panel

- [ ] B6.1 Unfold theme
- [ ] B6.2 Stock and order management
- [ ] B6.3 Staff roles and permissions
- [ ] B6.4 Log of admin changes

### B7 Checkout and payments

- [ ] B7.1 Safe stock reservation
- [ ] B7.2 Delivery and tax calculation
- [ ] B7.3 Payment provider checkout
- [ ] B7.4 Verified payment confirmations, safe if received twice
- [ ] B7.5 Refunds
- [ ] B7.6 Cash on delivery: number confirmation, order limit and cash collected status

### B8 Accounts and orders

- [ ] B8.1 Email and social login with django-allauth
- [ ] B8.2 Merge the guest cart after sign-in
- [ ] B8.3 Saved addresses
- [ ] B8.4 Orders with status history
- [ ] B8.5 Cancellations and returns

### B9 Background jobs and email

- [ ] B9.1 Celery with Redis
- [ ] B9.2 Release expired stock reservations
- [ ] B9.3 Order, delivery and password emails

### B10 Signature features

- [ ] B10.1 Ask to find: turn a request into product filters
- [ ] B10.2 Gift notes and hidden prices
- [ ] B10.3 Wishlists, shared carts and votes
- [ ] B10.4 Verified reviews with safety checks

### B11 Launch and operations

- [ ] B11.1 Image storage and resizing
- [ ] B11.2 Error tracking
- [ ] B11.3 Rate limits and security review
- [ ] B11.4 Database backups, including a test restore
- [ ] B11.5 Production hosting for both apps
- [ ] B11.6 Load the real products

## 6. Phase 5 ideas

Not scored until we commit to them: more categories, loyalty rewards, personal recommendations, outside sellers and Meilisearch.

## 7. Achievements

| Date | Achievement | Tasks |
|---|---|---|
| 15 Dec 2026 | Strategy written | P1 |
| 15 Dec 2026 | Next.js and Django chosen | P2 |
| 15 Dec 2026 | Project context and checklists created | P3 |
| 15 Dec 2026 | Shopend named, with Bangladesh as launch country and us as the only seller | P4, P6, P7 |
| 16 Dec 2026 | Storefront built: home, categories, search, product pages and cart | F1 to F5, except F1.6 |
| 16 Dec 2026 | Gift finder working, with 37 illustrated sample products | F10, F1.9, F1.11 |
| 16 Dec 2026 | Sample cash-on-delivery checkout working | F6.1, F6.2, F6.4, F6.6 |
| 16 Dec 2026 | Shop redesigned in a modern style, with photos of all 38 sample products and a "Buy now" button | F1 to F6, F10 |
| 16 Dec 2026 | Register, login and password reset pages working with sample accounts, filling in details at checkout | F7.1 |

### Milestones

- [x] **First look:** browse sample products and use the gift finder on a phone (F1, F2, F10)
- [ ] **Working storefront:** search, view and fill a cart (Phase 1)
- [ ] **First test order:** buy and refund with test payments (Phase 2)
- [ ] **Open for business:** first real order (Phase 3)
- [ ] **Next level:** all signature features live (Phase 4)

Milestones aren't included in the scores, because their tasks are already counted.

## 8. How to keep this file useful

1. Tick a task only when it works and has been tested. Frontend tasks count when they work with sample data; connecting them to Django is tracked by F1.6 and the backend tasks.
2. In the same change, update the module, area and phase scores, then "Next up" and the date.
3. Record finished modules and milestones under Achievements.
4. Give new tasks the next free number. Never reuse an old one.
5. When a decision changes, update STRATEGY.md too.
