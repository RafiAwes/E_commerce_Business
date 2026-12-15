"use client";

import { Minus, Plus } from "lucide-react";
import Link from "next/link";
import { cart, useCart } from "@/lib/cart";
import { money, productImage } from "@/lib/shop";
import { Art } from "./art";

export function CartLines() {
  const { items } = useCart();
  return (
    <ul className="divide-y divide-line">
      {items.map(({ slug, variantId, qty, product, variant }) => (
        <li key={`${slug}-${variantId}`} className="flex gap-4 py-4">
          <Link
            href={`/product/${slug}`}
            onClick={() => cart.setOpen(false)}
            className="size-24 shrink-0 overflow-hidden rounded-lg"
            tabIndex={-1}
            aria-hidden="true"
          >
            <Art src={productImage(variant)} alt="" sizes="96px" />
          </Link>
          <div className="min-w-0 flex-1">
            <div className="flex justify-between gap-3">
              <Link
                href={`/product/${slug}`}
                onClick={() => cart.setOpen(false)}
                className="leading-snug font-semibold hover:underline"
              >
                {product.name}
              </Link>
              <span className="font-semibold">{money(product.price * qty)}</span>
            </div>
            <p className="text-sm text-muted">{variant.name}</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
              <div className="flex items-center rounded-md border border-line">
                <button
                  type="button"
                  aria-label={`One fewer ${product.name}`}
                  disabled={qty === 1}
                  onClick={() => cart.setQty(slug, variantId, qty - 1)}
                  className="grid size-11 place-items-center disabled:opacity-35"
                >
                  <Minus className="size-4" aria-hidden="true" />
                </button>
                <span className="w-7 text-center font-semibold" aria-live="polite">
                  <span className="sr-only">Quantity </span>
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label={`One more ${product.name}`}
                  disabled={qty >= variant.stock}
                  onClick={() => cart.setQty(slug, variantId, qty + 1)}
                  className="grid size-11 place-items-center disabled:opacity-35"
                >
                  <Plus className="size-4" aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => cart.setQty(slug, variantId, 0)}
                className="min-h-11 font-medium text-muted underline underline-offset-4 hover:text-ink"
              >
                Remove<span className="sr-only"> {product.name}</span>
              </button>
            </div>
            {qty >= variant.stock && (
              <p className="mt-1 text-sm text-accent">That&apos;s all we have in stock.</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
