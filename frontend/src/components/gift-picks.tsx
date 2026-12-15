"use client";

import Link from "next/link";
import { useRef } from "react";
import type { GiftPick } from "@/lib/gifts";
import { calm, gsap, useGSAP } from "@/lib/motion";
import { firstAvailable, productImage } from "@/lib/shop";
import { Art } from "./art";
import { Price, useAddToCart } from "./product-card";

export function PickCard({ pick, eager }: { pick: GiftPick; eager?: boolean }) {
  const { product } = pick;
  const variant = firstAvailable(product);
  const picture = useRef<HTMLDivElement>(null);
  const add = useAddToCart(product);

  return (
    <article className="relative flex h-full gap-4 overflow-hidden rounded-lg border border-line bg-card sm:flex-col sm:gap-0">
      <div ref={picture} className="w-32 shrink-0 overflow-hidden sm:aspect-[4/3] sm:w-full">
        <Art
          src={productImage(variant)}
          alt=""
          eager={eager}
          sizes="(min-width: 640px) 33vw, 128px"
          className="h-full"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col py-3 pr-3 sm:p-4">
        <h3 className="text-lg">
          <Link href={`/product/${product.slug}`} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 leading-snug text-muted">{product.gift.reason}</p>
        <p className="mt-2 text-sm font-medium text-brand">
          {pick.matches.slice(0, 2).join(" · ")}
        </p>
        {pick.miss && <p className="text-sm font-medium text-accent">{pick.miss}</p>}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          <Price product={product} className="text-lg" />
          <button
            type="button"
            onClick={() => add(variant.id, picture.current)}
            aria-label={`Add to cart: ${product.name}`}
            className="btn btn-primary relative z-10 min-h-11 px-4"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

/** Brings the new cards in whenever the answers change. */
export function GiftPicks({ picks, eager }: { picks: GiftPick[]; eager?: boolean }) {
  const list = useRef<HTMLUListElement>(null);
  const key = picks.map((p) => p.product.slug).join();
  const shown = useRef(key);

  useGSAP(
    () => {
      // The first set is already on screen from the server, so only changes move.
      if (shown.current === key) return;
      shown.current = key;
      if (calm()) return;
      gsap.from("li", {
        y: 14,
        opacity: 0,
        duration: 0.35,
        stagger: 0.05,
        ease: "power2.out",
        clearProps: "all",
      });
    },
    { scope: list, dependencies: [key], revertOnUpdate: true },
  );

  return (
    <ul ref={list} className="grid gap-4 sm:grid-cols-3 lg:gap-6">
      {picks.map((p) => (
        <li key={p.product.slug}>
          <PickCard pick={p} eager={eager} />
        </li>
      ))}
    </ul>
  );
}
