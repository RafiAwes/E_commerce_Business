import type { Metadata } from "next";
import { OrderView } from "./order-view";

export const metadata: Metadata = { title: "Order placed", robots: { index: false } };

export default function OrderPage() {
  return (
    <div className="wrap pt-8 md:pt-10">
      <OrderView />
    </div>
  );
}
