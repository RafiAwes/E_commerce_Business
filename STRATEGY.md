# Shopend strategy

Status: the frontend is being built with sample data, 16 December 2026.

**Decided:** the name is Shopend, we are the only seller for now, we launch in Bangladesh, cash on delivery is offered, and the frontend is built first with sample data and images.

## 1. The idea

A family-safe store for every everyday category, where finding the right product is quick and browsing is enjoyable.

A new store can't beat Amazon on range, price or delivery speed. It can win on three things:

1. **Less effort.** Shoppers describe what they need and get a few good choices, not 4,000 results.
2. **More trust.** The full price, honest reviews and delivery date are visible before checkout.
3. **More enjoyment.** The site is fast and worth browsing, without tricks or pressure.

When a feature idea doesn't help with one of these, we skip it.

## 2. Business model

| Model | Good | Hard |
|---|---|---|
| **Single seller**: we list and sell everything | Simple, full quality control, quickest to launch | We source or stock every product |
| **Marketplace**: other sellers list products | Range grows quickly | Seller checks, payouts, disputes, fake goods, and no buyers without sellers |
| **Dropshipping**: suppliers ship for us | Little stock to buy | Thin margins, weak control of quality and delivery |

**Decided: launch as a single seller, which is us, and design the database so sellers can be added later.** Every product belongs to a seller from day one; at launch there is only one. This avoids a painful rebuild without paying for marketplace features early.

## 3. Products

**The site supports every category, but the launch shouldn't fill them all.** Twelve nearly empty categories look abandoned. Three or four full ones look like a real shop.

- **Launch:** Home & Kitchen, Electronics Accessories, Beauty & Personal Care, Toys & Gifts. They suit gifting and browsing, and most items are easy to ship.
- **Next:** Fashion (needs sizing and has more returns), Books & Stationery, Sports, Pets.
- **Later:** Groceries (expiry dates), Large Appliances and Furniture (special delivery).

### Not allowed

- Adult products and sexual content
- Weapons, ammunition and explosives
- Drugs, tobacco, vapes and alcohol
- Prescription medicine
- Counterfeit, stolen or recalled goods
- Gambling products
- Hateful or graphically violent items

**How it's enforced:** there is no category for these goods, banned words are flagged when a product is saved, and flagged products stay hidden until an admin approves them. Review text and photos go through the same check. Once there are outside sellers, every new seller's products are reviewed by a person.

## 4. What makes it next level

### Signature features

1. **Gift finder.** The main feature, and part of the first build. See below.
2. **Shop by moment.** Alongside categories, people can browse by situation: "Eid gifts", "New home", "Monsoon evenings", "Load-shedding essentials".
3. **Ask to find.** Search accepts plain language, such as "a quiet fan for a small room under ৳2,000". Normal keyword search always works as well.
4. **Shop together.** Share a cart or wishlist by link, so family and friends can add items and vote.
5. **Honest product pages.** A short "Good for / Not ideal for" summary, the total cost, a delivery date and reviews from verified buyers only.

### Gift finder

Choosing a gift is hard because people know the person, not the product. So Shopend asks about the person.

**How it works.** The shopper answers four short questions, on the home page or the gift finder page. Ideas update with every answer.

| Question | Choices |
|---|---|
| Who | Mum, dad, partner, sibling, friend, child (with age), grandparent, colleague, new parents |
| Occasion | Birthday, Eid, wedding, anniversary, Pohela Boishakh, Durga Puja, Christmas, new home, thank you, just because |
| Enjoys | Cooking, tech, beauty, reading, art, home, games, outdoors, or "not sure" |
| Budget | Up to ৳500, ৳1,000, ৳2,000, ৳5,000, or their own amount |

**What they get**

- Three strong picks first, each with a plain reason: "Useful every day, and fits someone who loves cooking"
- One surprise pick, and a "Show more" button
- Any answer can be changed without starting again
- A link to send the choices to a sibling or friend for an opinion
- If nothing fits, the closest options, with a note on which answer was relaxed

**How picks are chosen.** Each product is tagged with suitable people, occasions, interests and ages. Budget, age and stock are strict limits; the other answers decide the ranking. It needs no AI, so it is free to run, quick, and works with sample data.

**Later:** gift note, gift wrap, hidden prices on the packing slip, and reminders for birthdays and occasions.

**Cash on delivery and gifts.** If a gift goes straight to the recipient, they would be asked to pay. Checkout must warn the buyer and suggest delivery to their own address. Sending a paid gift directly needs online payment.

### Small touches

- Product image glides into the cart when added
- Friendly empty pages and error messages that say what to do next
- Order tracking that reads like a story, not a status code
- Light and dark themes, with animation reduced for people who prefer that

### What we won't do

Fake countdowns, invented "12 people are viewing this" messages, surprise fees, pre-ticked extras or hard-to-find cancellation. They may lift a sale today, but they cost trust.

### Made for Bangladesh

- Prices in taka with local number grouping, such as ৳1,25,000
- Bangladeshi mobile number and district, area and address fields; no postcode required
- Delivery price and time shown separately for inside and outside Dhaka
- Cash on delivery at launch; bKash, Nagad and cards are candidates for online payment
- Light pages that work on slower mobile connections
- English first, with layouts and fonts that can also show Bangla (language choice still open)

**Keeping cash on delivery safe:** confirm the mobile number before dispatch, flag repeated refused orders, and set a maximum order value. Exact limits and delivery fees will be set with the courier.

### Sample data and images

There are 38 sample products across the four launch categories, with realistic taka prices, options, stock levels and gift tags. Some will be on sale, low in stock or sold out, so every situation can be tested.

Photos come from Unsplash, which allows free commercial use. They stand in for our own product photos, which must replace them before launch. Nothing is copied from other shops. There will be no invented customer reviews.

## 5. Ease-of-use rules

Every screen is checked against these:

- Designed for phones first, then larger screens
- Any product reachable in three taps or one search
- Guest checkout; an account is optional and offered after the order
- Checkout on one page, with delivery cost shown in the cart
- One main button per screen
- Filters suited to the category, with the number of results shown
- Usable by keyboard and screen reader (WCAG 2.2 AA)
- Main content visible within 2.5 seconds on a typical phone

## 6. Main journey

Home → Search or browse → Product → Cart → Checkout → Confirmation → Tracking → Review or reorder

| Screen | Its one job |
|---|---|
| Home | Get people to something interesting quickly |
| Results | Narrow many products to a few |
| Product | Answer every doubt before buying |
| Cart | Show the real total |
| Checkout | Take payment with the least typing |
| Tracking | Answer "where is my order?" without contacting support |

## 7. Technology

| Part | Choice | Why |
|---|---|---|
| **Frontend** (decided) | Next.js with TypeScript | Quick pages, good for Google search |
| **Backend** (decided) | Django | Mature, secure defaults, built-in admin |
| API | Django REST Framework with drf-spectacular | Well-known, and it documents the API automatically |
| Shared types | TypeScript client generated from the API schema | Frontend and backend can't silently drift apart |
| Database | PostgreSQL, through Django's ORM | Reliable for orders, stock and money |
| Login | django-allauth with secure session cookies | Email and social login without storing tokens in the browser |
| Admin | Django admin with the Unfold theme | Manage products, stock and orders without building a panel |
| Styling | Tailwind CSS and Radix UI | Our own look on top of accessible menus and panels |
| Animation | GSAP | Smooth, well-controlled movement, reduced for people who prefer that |
| Frontend data | TanStack Query, added when the API exists | Keeps cart and stock information fresh |
| Forms | React Hook Form with Zod | Clear, instant form errors; Django still validates everything |
| Product details | Shared fields plus flexible attributes per category (JSONB) | A phone and a shirt need different details |
| Tests | pytest, Vitest and Playwright | Cover the server, components and the full buying journey |
| Code quality | Ruff, ESLint and Prettier | Consistent code, mistakes caught early |
| Local setup | Docker Compose | Runs PostgreSQL, and later Redis and Celery, the same way everywhere |

**Added when a phase needs it:**

| Part | Choice | Phase |
|---|---|---|
| Background jobs | Celery with Redis, for emails and releasing reserved stock | 2 |
| Payments | Cash on delivery first; then a hosted checkout from a Bangladeshi provider, so card details never touch our server | 2 |
| Email | A delivery service such as Resend or Amazon SES | 2 |
| Images | Cloudflare R2 storage, resized for each screen | 3 |
| Error tracking | Sentry | 3 |
| Analytics | PostHog | 3 |
| Automated checks | GitHub Actions | 3 |
| Hosting | Vercel for Next.js; Railway or Render for Django, PostgreSQL and Redis | 3 |
| Ask to find | An AI model that turns a request into filters, so it only shows products in our database | 4 |
| Search | PostgreSQL search from Phase 1, then Meilisearch if the catalogue outgrows it | 5 |

**How it fits together:** one repository with a `frontend` folder and a `backend` folder. Next.js handles what shoppers see. Django owns all the data and business rules, including prices, stock and orders. Next.js never connects to the database directly. Django stays one application, because microservices would add work with no benefit at this size.

**Must be right from the first version:**

- Prices and totals are calculated on the server, never trusted from the browser
- Money is stored as whole numbers in the smallest unit
- Stock is reserved safely, so two people can't buy the last item
- An online order is marked paid only after the payment provider confirms it; a cash order only after the courier reports the cash collected
- Admin pages are protected by role, and admin changes are logged

## 8. Build phases

| Phase | What gets built | Done when |
|---|---|---|
| **1. Storefront** | Design system, home, gift finder, categories, search, product page, cart, sample products | Someone can browse and fill a cart comfortably on a phone |
| **2. Selling** | Checkout, cash on delivery, test online payments, orders, accounts, emails, admin for products, stock and orders | A test order works from start to finish, including a refund |
| **3. Launch** | Real products, live payments, policies, analytics, security and speed checks | Real customers can buy, and we can support them |
| **4. Delight** | Ask to find, gift mode, shared carts, verified reviews, moments | Each feature is used and improves the numbers below |
| **5. Growth** | More categories, loyalty, recommendations, possibly outside sellers | Repeat orders are healthy enough to justify expansion |

The gift finder and a simple version of "Shop by moment" go into Phase 1, so the store has its own character from the start.

**Frontend first:** the Phase 1 screens, then the Phase 2 screens, are built with sample data. The Django backend follows and replaces the sample data. Until then, checkout is a demonstration and places no real orders.

## 9. Measuring success

**Main number: customers who order again within 60 days.** It shows whether people liked both the site and the purchase.

Supporting numbers:

- Visitors who place an order
- Carts that become orders
- Searches with no results
- Orders returned, with reasons
- Support messages per 100 orders

We'll set targets from the first month of real data instead of guessing now.

## 10. Getting customers

1. **Gift and moment pages** that answer real searches, such as "gifts for new parents"
2. **Short videos** of products actually being used
3. **Shared carts and wishlists**, which bring in friends naturally
4. **Useful emails** only: back in stock, price drop and reorder reminders, with permission

Hold off on heavy advertising until visitors are buying. Before that, ads only pay to reveal problems.

## 11. Biggest risks

| Risk | Response |
|---|---|
| Too many categories too soon | Start with three or four, and expand when they sell |
| Too many features before the first sale | Phases 1 to 3 come before the clever features |
| Unreliable suppliers | Order samples and use at least two suppliers for key products |
| Payment fraud | Use the provider's fraud tools and review unusual orders by hand |
| Legal and tax requirements | Check consumer, privacy and tax rules locally before launch |

## 12. Decisions needed from you

| Decision | Proposal | Needed before |
|---|---|---|
| Launch categories | Home & Kitchen, Electronics Accessories, Beauty & Personal Care, Toys & Gifts | Phase 1 |
| Additional tech stack | Section 7 | Phase 1 |
| Visual style | Modern and clean: real photos, neutral background, bottle green for actions, red for sale prices only | Phase 1 |
| Site language | English first, Bangla later | Phase 1 |
| Online payments | Cash on delivery first, then bKash, Nagad and cards | Phase 2 |
| Delivery fees and courier | Sample fees until a courier is chosen | Phase 3 |
| Where products come from | Sample data | Phase 3 |
| Budget | Free or low-cost services where possible | Phase 3 |
