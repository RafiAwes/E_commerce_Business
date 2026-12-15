"use client";

import Link from "next/link";

export default function ErrorPage() {
  return (
    <div className="wrap py-20 md:py-28">
      <h1 className="text-3xl md:text-4xl">This page didn&apos;t load</h1>
      <p className="mt-3 max-w-prose text-lg text-muted">
        Your cart is safe. Reload the page, or head back to the shop.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={() => location.reload()} className="btn btn-primary">
          Reload the page
        </button>
        <Link href="/shop" className="btn btn-quiet">
          Go to the shop
        </Link>
      </div>
    </div>
  );
}
