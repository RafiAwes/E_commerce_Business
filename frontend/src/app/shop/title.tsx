"use client";

import { useSearchParams } from "next/navigation";

export function ShopTitle() {
  const params = useSearchParams();
  const query = params.get("q");
  return (
    <h1 className="mb-8 text-3xl break-words md:text-4xl">
      {query ? `Results for “${query}”` : params.has("sale") ? "Sale" : "All products"}
    </h1>
  );
}
