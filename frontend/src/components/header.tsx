import Link from "next/link";
import { Suspense } from "react";
import {
  allCategories,
  allProducts,
  delivery,
  firstAvailable,
  money,
  productImage,
} from "@/lib/shop";
import { AccountButton } from "./account-button";
import { CartButton } from "./cart-button";
import { Logo } from "./logo";
import { NavLinks, NavList } from "./nav-links";
import { SearchBox } from "./search-box";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/shop", label: "All products" },
  ...allCategories.map((c) => ({ href: `/category/${c.slug}`, label: c.name })),
  { href: "/moments", label: "Shop by moment" },
  { href: "/gifts", label: "Gift finder" },
  { href: "/shop?sale=1", label: "Sale", sale: true },
];

const suggestions = allProducts.map((p) => ({
  slug: p.slug,
  name: p.name,
  price: p.price,
  image: productImage(firstAvailable(p)),
}));

export function Header() {
  return (
    <>
      <div className="bg-night text-sm text-white">
        <p className="wrap py-2 text-center">
          Cash on delivery across Bangladesh
          <span className="hidden sm:inline">
            . Delivery in Dhaka {money(delivery.dhaka.fee)}, elsewhere {money(delivery.outside.fee)}
          </span>
        </p>
      </div>
      <header className="sticky top-0 z-30 border-b border-line bg-page">
        <div className="wrap grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-3 md:grid-cols-[auto_1fr_auto] md:gap-x-12">
          <Link href="/" aria-label="Shopend home">
            <Logo />
          </Link>
          <div className="col-span-2 row-start-2 md:col-span-1 md:col-start-2 md:row-start-1 md:max-w-2xl">
            <SearchBox suggestions={suggestions} />
          </div>
          <div className="flex items-center md:col-start-3">
            <ThemeToggle />
            <AccountButton />
            <CartButton />
          </div>
        </div>
        <nav aria-label="Main" className="hidden lg:block">
          <Suspense fallback={<NavList links={links} path="" />}>
            <NavLinks links={links} />
          </Suspense>
        </nav>
      </header>
    </>
  );
}
