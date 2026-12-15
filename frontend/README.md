# Shopend frontend

The shop that customers see. Built with Next.js, TypeScript, Tailwind CSS and GSAP.

## Run it

```powershell
npm install
npm run dev
```

Then open http://localhost:3000.

| Command          | What it does                                |
| ---------------- | ------------------------------------------- |
| `npm run dev`    | Runs the shop and updates it as you edit    |
| `npm run build`  | Builds the version to publish               |
| `npm start`      | Runs the built version                      |
| `npm test`       | Tests the catalogue, gift finder and checkout |
| `npm run lint`   | Checks the code for mistakes                |
| `npm run format` | Tidies the code style                       |

Before publishing, set `NEXT_PUBLIC_SITE_URL` to the real address, so shared links show the right
picture.

## Where things are

| Path                       | Contents                                             |
| -------------------------- | ---------------------------------------------------- |
| `src/data/catalogue.ts`    | Sample products, categories and moments              |
| `src/lib/shop.ts`          | Search, filters, prices and sample delivery fees     |
| `src/lib/gifts.ts`         | How the gift finder chooses and explains its picks   |
| `src/lib/order.ts`         | Checkout rules and the 64 districts                  |
| `src/app`                  | One folder per page                                  |
| `src/components`           | Shared parts, such as product cards and the cart     |
| `src/lib/image-loader.ts`  | Asks for each photo at the size the screen needs     |

## Add a sample product

1. Add it to `src/data/catalogue.ts`.
2. Give each option at least one Unsplash photo id: the part after `photo-` in the image address.
3. Run `npm test`.

## Photos

Sample photos load straight from Unsplash, so the shop needs an internet connection to show them.
To use our own, change `photo` in `src/lib/shop.ts` and the address in `src/lib/image-loader.ts`.

## Still sample-only

Any email and password will log in, because nothing checks them yet. Passwords are never stored or
sent, and "Forgot your password?" doesn't send an email. `src/lib/account.ts` is the file to connect to Django.

The cart is saved in the browser and orders aren't sent anywhere. Django must recalculate every
price, delivery fee and stock level when it takes over.
