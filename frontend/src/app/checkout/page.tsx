import type { Metadata } from "next";
import { CheckoutForm } from "./checkout-form";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="wrap pt-8 md:pt-10">
      <h1 className="text-3xl md:text-4xl">Checkout</h1>
      <CheckoutForm />
    </div>
  );
}
