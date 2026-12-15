import type { Metadata } from "next";
import { CartView } from "./cart-view";

export const metadata: Metadata = { title: "Your cart", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="wrap pt-8 md:pt-10">
      <h1 className="text-3xl md:text-4xl">Your cart</h1>
      <CartView />
    </div>
  );
}
