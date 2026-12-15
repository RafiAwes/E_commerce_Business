"use client";

import { Banknote, Check, Minus, Plus, Truck, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import type { Product } from "@/data/types";
import { cart } from "@/lib/cart";
import {
  delivery,
  firstAvailable,
  getCategory,
  money,
  percentOff,
  photo,
  productImage,
} from "@/lib/shop";
import { Art } from "./art";
import { Price, useAddToCart } from "./product-card";

export function ProductDetail({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(firstAvailable(product).id);
  const [view, setView] = useState(0);
  const [qty, setQty] = useState(1);
  const picture = useRef<HTMLDivElement>(null);
  const add = useAddToCart(product);
  const router = useRouter();

  const variant = product.variants.find((v) => v.id === variantId)!;
  const category = getCategory(product.category)!;
  const soldOut = variant.stock === 0;
  const many = product.variants.length > 1;
  const views = variant.photos.map((id, i) => ({
    src: photo(id),
    label: `${product.name} in ${variant.name}${i ? `, picture ${i + 1}` : ""}`,
  }));

  return (
    <div className="wrap pt-5 md:pt-8">
      <nav aria-label="Breadcrumb" className="mb-3">
        <ol className="flex items-center gap-2 text-sm text-muted">
          <li>
            <Link href="/" className="inline-block py-2 hover:text-ink hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={`/category/${category.slug}`}
              className="inline-block py-2 hover:text-ink hover:underline"
            >
              {category.name}
            </Link>
          </li>
        </ol>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <div ref={picture} className="overflow-hidden rounded-lg">
            <Art
              src={views[view].src}
              alt={views[view].label}
              sizes="(min-width: 1344px) 660px, (min-width: 1024px) 50vw, 100vw"
              eager
            />
          </div>
          <div
            className="mt-3 flex gap-3"
            role="group"
            aria-label="Pictures"
            hidden={views.length < 2}
          >
            {views.map((v, i) => (
              <button
                key={v.src}
                type="button"
                aria-label={v.label}
                aria-pressed={i === view}
                onClick={() => setView(i)}
                className="size-20 overflow-hidden rounded-md border border-line aria-pressed:border-2 aria-pressed:border-ink"
              >
                <Art src={v.src} alt="" sizes="80px" eager />
              </button>
            ))}
          </div>
        </div>

        <div>
          <h1 className="text-3xl md:text-4xl">{product.name}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-3">
            <Price product={product} className="text-2xl" />
            {product.compareAt && (
              <span className="rounded bg-[#c8102e] px-1.5 py-0.5 text-sm font-semibold text-white">
                {percentOff(product)}% off
              </span>
            )}
          </p>
          <p className="mt-4 max-w-prose text-lg text-muted">{product.summary}</p>

          {many && (
            <fieldset className="mt-6">
              <legend className="mb-2 font-semibold">
                Option: <span className="font-normal">{variant.name}</span>
              </legend>
              <div className="flex flex-wrap gap-3">
                {product.variants.map((v) => (
                  <label
                    key={v.id}
                    className="flex items-center gap-2.5 rounded-md border border-line p-1.5 pr-4 font-medium has-checked:border-ink has-checked:ring-1 has-checked:ring-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus"
                  >
                    <input
                      type="radio"
                      name="variant"
                      className="sr-only"
                      checked={v.id === variantId}
                      onChange={() => {
                        setVariantId(v.id);
                        setView(0);
                        setQty(1);
                      }}
                    />
                    <span className="size-12 overflow-hidden rounded">
                      <Art src={productImage(v)} alt="" sizes="48px" eager />
                    </span>
                    {v.name}
                    {v.stock === 0 && <span className="text-sm text-muted">(sold out)</span>}
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <p className={`mt-6 font-medium ${variant.stock <= 5 ? "text-accent" : "text-brand"}`}>
            {soldOut
              ? "Sold out for now"
              : variant.stock <= 5
                ? `${variant.stock} left in stock`
                : "In stock"}
          </p>
          {soldOut ? (
            <Link href={`/category/${category.slug}`} className="btn btn-quiet mt-3">
              See similar products
            </Link>
          ) : (
            <div className="mt-3 flex flex-wrap gap-3">
              <div className="flex items-center rounded-md border border-line">
                <button
                  type="button"
                  aria-label="One fewer"
                  disabled={qty === 1}
                  onClick={() => setQty(qty - 1)}
                  className="grid size-12 place-items-center disabled:opacity-35"
                >
                  <Minus className="size-5" aria-hidden="true" />
                </button>
                <span className="w-8 text-center text-lg font-semibold" aria-live="polite">
                  <span className="sr-only">Quantity </span>
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="One more"
                  disabled={qty >= variant.stock}
                  onClick={() => setQty(qty + 1)}
                  className="grid size-12 place-items-center disabled:opacity-35"
                >
                  <Plus className="size-5" aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  add(variantId, picture.current, qty);
                  setQty(1);
                }}
                className="btn btn-primary min-h-12 flex-1 whitespace-nowrap"
              >
                Add to cart
              </button>
              <button
                type="button"
                onClick={() => {
                  cart.add(product.slug, variantId, qty);
                  router.push("/checkout");
                }}
                className="btn btn-quiet min-h-12 basis-full sm:flex-1 sm:basis-auto"
              >
                Buy now
              </button>
            </div>
          )}

          <ul className="mt-6 space-y-2 border-y border-line py-4">
            <li className="flex gap-3">
              <Truck className="mt-0.5 size-5 shrink-0 stroke-[1.6]" aria-hidden="true" />
              <span>
                Dhaka: {money(delivery.dhaka.fee)}, {delivery.dhaka.days}. Elsewhere:{" "}
                {money(delivery.outside.fee)}, {delivery.outside.days}.
              </span>
            </li>
            <li className="flex gap-3">
              <Banknote className="mt-0.5 size-5 shrink-0 stroke-[1.6]" aria-hidden="true" />
              <span>Pay in cash when it arrives.</span>
            </li>
          </ul>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <Honest title="Good for" items={product.goodFor} good />
            <Honest title="Not ideal for" items={product.notFor} />
          </div>

          <h2 className="mt-10 text-lg">Details</h2>
          <dl className="mt-2 divide-y divide-line">
            {product.details.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[9rem_1fr] gap-4 py-2.5">
                <dt className="text-muted">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-10 text-lg">Giving this to someone?</h2>
          <p className="mt-1 text-muted">{product.gift.reason}</p>
        </div>
      </div>
    </div>
  );
}

function Honest({ title, items, good }: { title: string; items: string[]; good?: boolean }) {
  const Icon = good ? Check : X;
  return (
    <div>
      <h2 className="text-lg">{title}</h2>
      <ul className="mt-2 space-y-1.5">
        {items.map((text) => (
          <li key={text} className="flex gap-2 leading-snug">
            <Icon
              className={`mt-0.5 size-5 shrink-0 stroke-2 ${good ? "text-brand" : "text-muted"}`}
              aria-hidden="true"
            />
            {text}
          </li>
        ))}
      </ul>
    </div>
  );
}
