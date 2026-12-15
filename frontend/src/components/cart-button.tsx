"use client";

import { ShoppingBag } from "lucide-react";
import { cart, useCart } from "@/lib/cart";

export function CartButton() {
  const { count } = useCart();
  return (
    <button
      type="button"
      data-cart-target
      onClick={() => cart.setOpen(true)}
      aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
      className="relative grid size-12 place-items-center rounded-md hover:bg-soft"
    >
      <ShoppingBag className="size-6" aria-hidden="true" />
      {count > 0 && (
        <span className="absolute top-1 right-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-semibold text-on-brand">
          {count}
        </span>
      )}
    </button>
  );
}
