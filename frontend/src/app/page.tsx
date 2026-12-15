import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Art } from "@/components/art";
import { GiftPanel } from "@/components/gift-panel";
import { Hero } from "@/components/hero";
import { MomentCard } from "@/components/moment-card";
import { ProductGrid } from "@/components/product-card";
import { allCategories, allMoments, allProducts, inStock, photo } from "@/lib/shop";

const available = allProducts.filter(inStock);
const onSale = available.filter((p) => p.compareAt).slice(0, 4);
const small = available.filter((p) => p.price <= 100_000 && !p.compareAt);
// Two from each category first, so the rows show the range of the shop.
const mixed = allCategories.flatMap((c) => small.filter((p) => p.category === c.slug).slice(0, 2));
const underThousand = [...new Set([...mixed, ...small])].slice(0, 8);

function Heading({ id, title, href }: { id: string; title: string; href?: string }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <h2 id={id} className="text-2xl md:text-3xl">
        {title}
      </h2>
      {href && (
        <Link href={href} className="link inline-flex min-h-11 shrink-0 items-center gap-1.5">
          See all
          <span className="sr-only">: {title}</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="wrap mt-12 md:mt-16" aria-labelledby="categories-title">
        <Heading id="categories-title" title="Shop by category" />
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {allCategories.map((c) => (
            <li key={c.slug}>
              <Link href={`/category/${c.slug}`} className="group block">
                <span className="block overflow-hidden rounded-lg">
                  <Art
                    src={photo(c.photo)}
                    alt=""
                    sizes="(min-width: 1344px) 310px, (min-width: 768px) 25vw, 50vw"
                    className="transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                  />
                </span>
                <span className="mt-3 block leading-snug font-semibold group-hover:underline">
                  {c.name}
                </span>
                <span className="text-sm text-muted">
                  {allProducts.filter((p) => p.category === c.slug).length} products
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap mt-14 md:mt-20" aria-labelledby="sale-title">
        <Heading id="sale-title" title="On sale" href="/shop?sale=1" />
        <ProductGrid products={onSale} />
      </section>

      <GiftPanel />

      <section className="wrap mt-14 md:mt-20" aria-labelledby="small-title">
        <Heading id="small-title" title="Under ৳1,000" href="/shop?sort=low" />
        <ProductGrid products={underThousand} />
      </section>

      <section className="wrap mt-14 md:mt-20" aria-labelledby="moments-title">
        <Heading id="moments-title" title="Shop by moment" href="/moments" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {allMoments.map((m) => (
            <li key={m.slug}>
              <MomentCard moment={m} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
