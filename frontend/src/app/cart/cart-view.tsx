"use client";

import Link from "next/link";
import { CartLines } from "@/components/cart-lines";
import { EmptyCart } from "@/components/empty-cart";
import { useCart, useReady } from "@/lib/cart";
import { delivery, money } from "@/lib/shop";

export function CartView() {
  const ready = useReady();
  const { items, subtotal } = useCart();
  if (!ready)
    return <div className="mt-8 h-64 rounded-lg bg-soft" role="status" aria-label="Loading cart" />;
  if (!items.length) return <EmptyCart />;

  return (
    <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_24rem]">
      <CartLines />
      <section aria-labelledby="total-title" className="self-start rounded-lg bg-soft p-6">
        <h2 id="total-title" className="text-xl">
          What you&apos;ll pay
        </h2>
        <table className="mt-3 w-full">
          <thead>
            <tr>
              <td />
              <th scope="col" className="pb-1 text-right font-medium text-muted">
                In Dhaka
              </th>
              <th scope="col" className="pb-1 text-right font-medium text-muted">
                Elsewhere
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" className="py-1 text-left font-normal">
                Items
              </th>
              <td className="text-right">{money(subtotal)}</td>
              <td className="text-right">{money(subtotal)}</td>
            </tr>
            <tr>
              <th scope="row" className="py-1 text-left font-normal">
                Delivery
              </th>
              <td className="text-right">{money(delivery.dhaka.fee)}</td>
              <td className="text-right">{money(delivery.outside.fee)}</td>
            </tr>
            <tr className="border-t border-line text-lg font-semibold">
              <th scope="row" className="pt-2 text-left">
                Total
              </th>
              <td className="pt-2 text-right">{money(subtotal + delivery.dhaka.fee)}</td>
              <td className="pt-2 text-right">{money(subtotal + delivery.outside.fee)}</td>
            </tr>
          </tbody>
        </table>
        <Link href="/checkout" className="btn btn-primary mt-6 w-full">
          Go to checkout
        </Link>
      </section>
    </div>
  );
}
