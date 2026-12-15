"use client";

import Link from "next/link";
import { useMemo, useRef } from "react";
import { Art } from "@/components/art";
import { useReady } from "@/lib/cart";
import { calm, gsap, useGSAP } from "@/lib/motion";
import { readOrder } from "@/lib/order";
import { money } from "@/lib/shop";

export function OrderView() {
  const ready = useReady();
  const order = useMemo(() => (ready ? readOrder() : null), [ready]);
  const pictures = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      if (!order || calm()) return;
      gsap.from("li", {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: "power2.out",
      });
    },
    { scope: pictures, dependencies: [order] },
  );

  if (!ready)
    return <div className="h-96 rounded-lg bg-soft" role="status" aria-label="Loading order" />;
  if (!order)
    return (
      <>
        <h1 className="text-3xl md:text-4xl">No recent order here</h1>
        <p className="mt-3 mb-6 text-lg text-muted">
          Order details are only kept in the tab where the order was placed.
        </p>
        <Link href="/shop" className="btn btn-primary">
          Go to the shop
        </Link>
      </>
    );

  const { customer } = order;
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_24rem]">
      <div>
        <h1 className="text-3xl md:text-4xl">Thank you, {customer.name.split(/\s+/)[0]}</h1>
        <p className="mt-3 max-w-prose text-lg">
          That&apos;s everything. Your parcel would arrive in {order.deliveryDays}, and you&apos;d
          pay <strong>{money(order.subtotal + order.deliveryFee)}</strong> in cash.
        </p>
        <p className="mt-3 max-w-prose rounded-lg border border-line bg-soft p-4">
          This is a preview shop, so no real order was sent.
        </p>
        <ul ref={pictures} className="mt-8 flex flex-wrap gap-4">
          {order.items.map((i) => (
            <li key={i.image} className="w-32">
              <div className="overflow-hidden rounded-lg">
                <Art src={i.image} alt="" sizes="128px" eager />
              </div>
              <p className="mt-2 leading-tight font-medium">
                {i.qty} × {i.name}
              </p>
            </li>
          ))}
        </ul>
        <Link href="/" className="btn btn-primary mt-8">
          Keep browsing
        </Link>
      </div>
      <section aria-labelledby="delivery-title" className="self-start rounded-lg bg-soft p-6">
        <h2 id="delivery-title" className="text-xl">
          Delivering to
        </h2>
        <address className="mt-2 break-words whitespace-pre-line not-italic">
          {`${customer.name}\n${customer.address}\n${customer.area}, ${customer.district}\n${customer.mobile}`}
        </address>
        {customer.isGift && customer.giftNote && (
          <>
            <h2 className="mt-6 text-xl">Gift note</h2>
            <p className="mt-2 break-words whitespace-pre-line">{customer.giftNote}</p>
          </>
        )}
        <p className="mt-6 text-sm text-muted">Order {order.id}</p>
      </section>
    </div>
  );
}
