"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { cart, useCart } from "@/lib/cart";
import { delivery, money } from "@/lib/shop";
import { useToast } from "@/lib/toast";
import { CartLines } from "./cart-lines";

export function CartDrawer() {
  const { open, items, subtotal } = useCart();
  const message = useToast();
  const close = () => cart.setOpen(false);

  return (
    <>
      <Dialog.Root open={open} onOpenChange={cart.setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="shade fixed inset-0 z-40 bg-black/50" />
          <Dialog.Content
            aria-describedby={undefined}
            className="sheet fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-page shadow-2xl outline-none"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <Dialog.Title className="text-xl">Your cart</Dialog.Title>
              <Dialog.Close
                aria-label="Close cart"
                className="grid size-12 place-items-center rounded-md hover:bg-soft"
              >
                <X className="size-6" aria-hidden="true" />
              </Dialog.Close>
            </div>
            {items.length ? (
              <>
                <div className="flex-1 overflow-y-auto px-5">
                  <CartLines />
                </div>
                <div className="border-t border-line p-5">
                  <p className="flex justify-between text-lg font-semibold">
                    <span>Subtotal</span>
                    <span>{money(subtotal)}</span>
                  </p>
                  <p className="mb-4 text-sm text-muted">
                    Plus delivery: {money(delivery.dhaka.fee)} in Dhaka,{" "}
                    {money(delivery.outside.fee)} elsewhere
                  </p>
                  <Link href="/checkout" onClick={close} className="btn btn-primary w-full">
                    Go to checkout
                  </Link>
                  <Link href="/cart" onClick={close} className="btn mt-1 w-full hover:bg-soft">
                    View full cart
                  </Link>
                </div>
              </>
            ) : (
              <div className="px-5 py-10">
                <p className="text-lg">Nothing here yet.</p>
                <p className="mt-1 text-muted">
                  Not sure where to start? Tell the gift finder who you&apos;re shopping for.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <Link href="/gifts" onClick={close} className="btn btn-primary">
                    Find a gift
                  </Link>
                  <Link href="/shop" onClick={close} className="btn btn-quiet">
                    Browse the shop
                  </Link>
                </div>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <div
        role="status"
        className="pointer-events-none fixed inset-x-4 bottom-20 z-40 flex justify-center lg:bottom-6"
      >
        {message && (
          <div className="pointer-events-auto flex items-center gap-4 rounded-lg bg-night py-2 pr-2 pl-5 text-white shadow-xl dark:bg-white dark:text-night">
            <span className="py-2 pr-3">{message.text}</span>
            {message.cart && (
              <button
                type="button"
                onClick={() => cart.setOpen(true)}
                className="min-h-11 rounded-md px-3 font-semibold underline underline-offset-4"
              >
                View cart
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}
