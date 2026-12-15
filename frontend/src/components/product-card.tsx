"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import type { Product } from "@/data/types";
import { cart } from "@/lib/cart";
import { flyToCart } from "@/lib/motion";
import { firstAvailable, inStock, money, percentOff, productImage } from "@/lib/shop";
import { toast } from "@/lib/toast";
import { Art } from "./art";

export function Price({ product, className = "" }: { product: Product; className?: string }) {
  return (
    <span className={`font-semibold ${className}`}>
      {product.compareAt ? (
        <>
          <span className="sr-only">Now </span>
          <span className="text-accent">{money(product.price)}</span>{" "}
          <span className="sr-only">was </span>
          <s className="text-[0.85em] font-normal text-muted">{money(product.compareAt)}</s>
        </>
      ) : (
        money(product.price)
      )}
    </span>
  );
}

export function useAddToCart(product: Product) {
  return (variantId: string, picture?: HTMLElement | null, qty = 1) => {
    if (cart.add(product.slug, variantId, qty)) {
      flyToCart(picture);
      toast(`${product.name} added.`, true);
    } else toast("You already have all we have in stock.", true);
  };
}

export function ProductCard({ product, eager }: { product: Product; eager?: boolean }) {
  const picture = useRef<HTMLDivElement>(null);
  const add = useAddToCart(product);
  const variant = firstAvailable(product);
  const available = inStock(product);

  return (
    <article className="group relative flex flex-col">
      <div className="relative">
        <div ref={picture} className="overflow-hidden rounded-lg">
          <Art
            src={productImage(variant)}
            alt=""
            sizes="(min-width: 1344px) 310px, (min-width: 768px) 25vw, 50vw"
            eager={eager}
            className={`transition-transform duration-500 motion-safe:group-hover:scale-[1.03] ${available ? "" : "opacity-60"}`}
          />
        </div>
        {available && product.compareAt && (
          <span className="absolute top-2.5 left-2.5 rounded bg-[#c8102e] px-1.5 py-0.5 text-sm font-semibold text-white">
            {percentOff(product)}% off
          </span>
        )}
        {available ? (
          <button
            type="button"
            onClick={() => add(variant.id, picture.current)}
            aria-label={`Add ${product.name} in ${variant.name} to cart`}
            className="absolute right-2.5 bottom-2.5 z-10 grid size-11 place-items-center rounded-full bg-white text-night shadow-sm transition-colors hover:bg-night hover:text-white"
          >
            <Plus className="size-5" aria-hidden="true" />
          </button>
        ) : (
          <span className="absolute top-2.5 left-2.5 rounded bg-night px-1.5 py-0.5 text-sm font-semibold text-white">
            Sold out
          </span>
        )}
      </div>
      <h3 className="mt-3 leading-snug font-medium tracking-normal">
        {/* The stretched link makes the whole card clickable, under the add button. */}
        <Link href={`/product/${product.slug}`} className="after:absolute after:inset-0">
          {product.name}
        </Link>
      </h3>
      <p className="mt-1 flex items-center justify-between gap-2">
        <Price product={product} />
        {product.variants.length > 1 && (
          <span className="flex gap-1" aria-hidden="true">
            {product.variants.map((v) => (
              <span
                key={v.id}
                className="size-3.5 rounded-full border border-black/20 dark:border-white/30"
                style={{ background: v.hex }}
              />
            ))}
          </span>
        )}
      </p>
    </article>
  );
}

const columns = {
  full: "grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6",
  /** Leaves room for the filters beside it. */
  beside: "grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4",
};

export function ProductGrid({
  products,
  eager = 0,
  layout = "full",
}: {
  products: Product[];
  eager?: number;
  layout?: keyof typeof columns;
}) {
  return (
    <ul className={columns[layout]}>
      {products.map((p, i) => (
        <li key={p.slug}>
          <ProductCard product={p} eager={i < eager} />
        </li>
      ))}
    </ul>
  );
}

export function GridSkeleton() {
  return (
    <div role="status" aria-label="Loading products" className={columns.full}>
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="motion-safe:animate-pulse">
          <div className="aspect-square rounded-lg bg-soft" />
          <div className="mt-3 h-5 w-3/4 rounded bg-soft" />
          <div className="mt-2 h-5 w-1/3 rounded bg-soft" />
        </div>
      ))}
    </div>
  );
}
