import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-20 md:py-28">
      <h1 className="text-3xl md:text-4xl">We can&apos;t find that page</h1>
      <p className="mt-3 max-w-prose text-lg text-muted">
        The link may be old, or the product may no longer be sold. Everything we have now is in the
        shop.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/shop" className="btn btn-primary">
          Go to the shop
        </Link>
        <Link href="/gifts" className="btn btn-quiet">
          Find a gift
        </Link>
      </div>
    </div>
  );
}
