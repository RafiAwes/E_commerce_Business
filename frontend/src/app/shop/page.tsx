import type { Metadata } from "next";
import { Suspense } from "react";
import { Browser } from "@/components/browser";
import { GridSkeleton } from "@/components/product-card";
import { ShopTitle } from "./title";

export const metadata: Metadata = {
  title: "All products",
  description: "Home, tech, beauty and toys in one place, with cash on delivery.",
};

export default function ShopPage() {
  return (
    <div className="wrap pt-8 md:pt-10">
      <Suspense fallback={<h1 className="mb-8 text-3xl md:text-4xl">All products</h1>}>
        <ShopTitle />
      </Suspense>
      <Suspense fallback={<GridSkeleton />}>
        <Browser />
      </Suspense>
    </div>
  );
}
