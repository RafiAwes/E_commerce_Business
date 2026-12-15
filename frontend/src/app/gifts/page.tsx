import type { Metadata } from "next";
import { Suspense } from "react";
import { GiftFinder } from "@/components/gift-finder";
import { GridSkeleton } from "@/components/product-card";

export const metadata: Metadata = {
  title: "Gift finder",
  description: "Describe the person, the occasion and your budget, and get a few good gift ideas.",
};

export default function GiftsPage() {
  return (
    <Suspense
      fallback={
        <>
          <div className="h-80 bg-soft">
            <h1 className="wrap pt-8 text-3xl md:pt-10 md:text-4xl">Gift finder</h1>
          </div>
          <div className="wrap mt-10">
            <GridSkeleton />
          </div>
        </>
      }
    >
      <GiftFinder />
    </Suspense>
  );
}
