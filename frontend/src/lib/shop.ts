import { categories, moments, products } from "@/data/catalogue";
import type { CategorySlug, Product, Variant } from "@/data/types";

// Every page reads products through this file. When the Django API is ready,
// only this file needs to change.

export const allProducts = products;
export const allCategories = categories;
export const allMoments = moments;

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getMoment = (slug: string) => moments.find((m) => m.slug === slug);

/** A cropped photo address. The image loader adds the size each screen needs. */
export const photo = (id: string, ratio = "1:1") =>
  `https://images.unsplash.com/photo-${id}?ar=${ratio}&fit=crop`;

export const productImage = (variant: Variant) => photo(variant.photos[0]);

export const percentOff = (product: Product) =>
  product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;

export const inStock = (product: Product) => product.variants.some((v) => v.stock > 0);
export const firstAvailable = (product: Product) =>
  product.variants.find((v) => v.stock > 0) ?? product.variants[0];

const taka = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });
/** Poisha in, "৳1,25,000" out. */
export const money = (poisha: number) => `৳${taka.format(poisha / 100)}`;

export function relatedProducts(product: Product, limit = 4) {
  return products
    .filter((p) => p.slug !== product.slug && inStock(p))
    .map((p) => ({
      p,
      score:
        (p.category === product.category ? 2 : 0) +
        (p.facet === product.facet ? 1 : 0) +
        p.moments.filter((m) => product.moments.includes(m)).length * 2,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ p }) => p);
}

/** Ranks by name first, then keywords, then description. Every word must match somewhere. */
export function searchProducts(query: string, list: Product[] = products) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return list;
  return list
    .map((p) => {
      const name = p.name.toLowerCase();
      const keywords = `${p.keywords} ${p.facet} ${getCategory(p.category)?.name}`.toLowerCase();
      const summary = `${p.summary} ${p.goodFor.join(" ")}`.toLowerCase();
      let score = 0;
      for (const word of words) {
        const points = name.includes(word)
          ? 5
          : keywords.includes(word)
            ? 3
            : summary.includes(word)
              ? 1
              : 0;
        if (!points) return { p, score: 0 };
        score += points;
      }
      return { p, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.p);
}

export const priceBands = [
  { id: "0-500", label: "Up to ৳500", min: 0, max: 50_000 },
  { id: "500-1000", label: "৳500 to ৳1,000", min: 50_001, max: 100_000 },
  { id: "1000-2000", label: "৳1,000 to ৳2,000", min: 100_001, max: 200_000 },
  { id: "2000-up", label: "Over ৳2,000", min: 200_001, max: Infinity },
] as const;

export const sortOptions = [
  { id: "best", label: "Recommended" },
  { id: "low", label: "Price: low to high" },
  { id: "high", label: "Price: high to low" },
  { id: "name", label: "Name: A to Z" },
] as const;

export type Filters = {
  q: string;
  category: CategorySlug | "";
  facets: string[];
  price: string;
  available: boolean;
  sale: boolean;
  sort: string;
};

const tests = {
  category: (p: Product, f: Filters) => !f.category || p.category === f.category,
  facets: (p: Product, f: Filters) => !f.facets.length || f.facets.includes(p.facet),
  price: (p: Product, f: Filters) => {
    const band = priceBands.find((b) => b.id === f.price);
    return !band || (p.price >= band.min && p.price <= band.max);
  },
  available: (p: Product, f: Filters) => !f.available || inStock(p),
  sale: (p: Product, f: Filters) => !f.sale || p.compareAt !== undefined,
};
type Test = keyof typeof tests;

const passes = (p: Product, f: Filters, skip?: Test) =>
  (Object.keys(tests) as Test[]).every((t) => t === skip || tests[t](p, f));

/**
 * Filters and sorts, and counts how many products each filter choice would
 * show given the other filters, so shoppers never click into an empty page.
 */
export function browse(f: Filters, base: Product[] = products) {
  const matched = searchProducts(f.q, base);
  const results = matched.filter((p) => passes(p, f));
  if (f.sort === "low") results.sort((a, b) => a.price - b.price);
  else if (f.sort === "high") results.sort((a, b) => b.price - a.price);
  else if (f.sort === "name") results.sort((a, b) => a.name.localeCompare(b.name));
  else results.sort((a, b) => Number(inStock(b)) - Number(inStock(a)));

  const pool = (skip: Test) => matched.filter((p) => passes(p, f, skip));
  const facetPool = pool("facets");
  const pricePool = pool("price");
  const categoryPool = matched.filter((p) => passes(p, { ...f, facets: [] }, "category"));

  return {
    results,
    facets: [...new Set(matched.filter((p) => tests.category(p, f)).map((p) => p.facet))]
      .sort()
      .map((name) => ({ name, count: facetPool.filter((p) => p.facet === name).length })),
    prices: priceBands.map((b) => ({
      ...b,
      count: pricePool.filter((p) => p.price >= b.min && p.price <= b.max).length,
    })),
    categories: categories.map((c) => ({
      ...c,
      count: categoryPool.filter((p) => p.category === c.slug).length,
    })),
    availableCount: pool("available").filter(inStock).length,
    saleCount: pool("sale").filter((p) => p.compareAt !== undefined).length,
  };
}

// Sample delivery prices, until a courier is chosen.
export const delivery = {
  dhaka: { fee: 7_000, days: "1 to 2 days", label: "Inside Dhaka" },
  outside: { fee: 13_000, days: "3 to 5 days", label: "Outside Dhaka" },
};
export const deliveryFor = (district: string) =>
  district === "Dhaka" ? delivery.dhaka : delivery.outside;
