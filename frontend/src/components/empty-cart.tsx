import Link from "next/link";

export function EmptyCart() {
  return (
    <div className="mt-6">
      <p className="max-w-prose text-lg text-muted">
        Your cart is empty. Tell the gift finder who you&apos;re shopping for, or browse the shop.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/gifts" className="btn btn-primary">
          Find a gift
        </Link>
        <Link href="/shop" className="btn btn-quiet">
          Browse the shop
        </Link>
      </div>
    </div>
  );
}
