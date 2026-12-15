import { describe, expect, it } from "vitest";
import {
  ages,
  answersFromParams,
  answersToParams,
  budgets,
  defaultAnswers,
  findGifts,
  interests,
  occasions,
  recipients,
} from "./gifts";
import { loginSchema, registerSchema, safeNext } from "./account";
import { cleanLines } from "./cart";
import { checkoutSchema, districts } from "./order";
import {
  allMoments,
  allProducts,
  browse,
  deliveryFor,
  money,
  productImage,
  searchProducts,
  type Filters,
} from "./shop";

const noFilters: Filters = {
  q: "",
  category: "",
  facets: [],
  price: "",
  available: false,
  sale: false,
  sort: "best",
};

describe("catalogue", () => {
  it("has unique slugs and whole-number prices", () => {
    expect(new Set(allProducts.map((p) => p.slug)).size).toBe(allProducts.length);
    expect(allProducts.every((p) => Number.isInteger(p.price) && p.price > 0)).toBe(true);
  });
  it("has a photo for every option", () => {
    for (const p of allProducts)
      for (const v of p.variants)
        expect(productImage(v), p.slug).toMatch(/photo-\d{10,13}-[0-9a-f]{12}\?/);
  });
  it("only points at moments that exist", () => {
    const slugs = allMoments.map((m) => m.slug);
    expect(allProducts.flatMap((p) => p.moments).every((m) => slugs.includes(m))).toBe(true);
  });
});

describe("money", () => {
  it("uses local number grouping", () => {
    expect(money(12_500_000)).toBe("৳1,25,000");
  });
});

describe("browse", () => {
  it("finds products by everyday words", () => {
    expect(searchProducts("cha pot")[0].slug).toBe("clay-teapot");
    expect(searchProducts("zzzz")).toEqual([]);
  });
  it("shows counts that match what each filter returns", () => {
    const base = { ...noFilters, category: "electronics" as const };
    for (const facet of browse(base).facets)
      expect(browse({ ...base, facets: [facet.name] }).results).toHaveLength(facet.count);
    for (const price of browse(base).prices)
      expect(browse({ ...base, price: price.id }).results).toHaveLength(price.count);
    for (const category of browse(noFilters).categories)
      expect(browse({ ...noFilters, category: category.slug }).results).toHaveLength(
        category.count,
      );
  });
});

describe("gift finder", () => {
  it("always offers three picks that respect stock, age and budget", () => {
    for (const { value: who } of recipients)
      for (const { value: occasion } of occasions)
        for (const { value: likes } of interests)
          for (const { value: budget } of budgets)
            for (const { value: age } of who === "child" ? ages : ages.slice(0, 1)) {
              const label = JSON.stringify({ who, occasion, likes, budget, age });
              const result = findGifts({ who, occasion, likes, budget, age });
              const everything = [
                ...result.picks,
                ...result.more,
                ...(result.surprise ? [result.surprise] : []),
              ];
              expect(result.picks.length, label).toBeGreaterThanOrEqual(who === "child" ? 2 : 3);
              expect(new Set(everything.map((r) => r.product.slug)).size, label).toBe(
                everything.length,
              );
              for (const { product, miss } of everything) {
                expect(
                  product.variants.some((v) => v.stock > 0),
                  label,
                ).toBe(true);
                if (budget && product.price > budget)
                  expect(miss, label).toContain("over your budget");
                if (who === "child") expect(product.ages![0], label).toBeLessThanOrEqual(age);
              }
            }
  });
  it("puts full matches first", () => {
    const { picks } = findGifts(defaultAnswers);
    expect(picks[0].miss).toBeUndefined();
    expect(picks[0].product.gift.interests).toContain("cooking");
  });
  it("survives a round trip through a shared link", () => {
    const answers = {
      who: "child",
      age: 9,
      occasion: "puja",
      likes: "art",
      budget: 75_000,
    } as const;
    expect(answersFromParams(new URLSearchParams(answersToParams(answers)))).toEqual(answers);
    expect(answersFromParams(new URLSearchParams("who=hacker&budget=-5"))).toEqual(defaultAnswers);
  });
});

describe("cart", () => {
  it("drops bad lines and caps quantity at stock", () => {
    expect(
      cleanLines([
        { slug: "arc-desk-lamp", variantId: "black", qty: 99 },
        { slug: "jigsaw-puzzle", variantId: "teal", qty: 1 },
        { slug: "gone", variantId: "x", qty: 1 },
        null,
      ]),
    ).toEqual([{ slug: "arc-desk-lamp", variantId: "black", qty: 4 }]);
  });
});

describe("accounts", () => {
  it("checks and tidies the details", () => {
    const valid = {
      name: "Test Buyer",
      email: " Test@Example.com ",
      mobile: "+880 1712-345678",
      password: "long enough",
    };
    expect(registerSchema.parse(valid)).toMatchObject({
      email: "test@example.com",
      mobile: "01712345678",
    });
    expect(registerSchema.safeParse({ ...valid, password: "short" }).success).toBe(false);
    expect(loginSchema.safeParse({ email: "nope", password: "x" }).success).toBe(false);
  });
  it("only returns to pages of this shop", () => {
    expect(safeNext("/checkout")).toBe("/checkout");
    expect(safeNext("/shop?sale=1")).toBe("/shop?sale=1");
    for (const bad of [
      null,
      "https://evil.example",
      "//evil.example",
      "/\\evil.example",
      "/login",
      "/reset-password?key=x",
    ])
      expect(safeNext(bad), String(bad)).toBe("/");
  });
});

describe("checkout", () => {
  const valid = {
    name: "Test Buyer",
    mobile: "+880 1712-345678",
    district: "Dhaka",
    area: "Mirpur",
    address: "House 1, Road 2",
    isGift: false,
    giftNote: "",
  };
  it("accepts and tidies Bangladeshi mobile numbers", () => {
    expect(checkoutSchema.parse(valid).mobile).toBe("01712345678");
    expect(checkoutSchema.safeParse({ ...valid, mobile: "01212345678" }).success).toBe(false);
    expect(checkoutSchema.safeParse({ ...valid, mobile: "0171234567" }).success).toBe(false);
  });
  it("knows all 64 districts and charges by area", () => {
    expect(new Set(districts).size).toBe(64);
    expect(deliveryFor("Dhaka").fee).toBeLessThan(deliveryFor("Sylhet").fee);
  });
});
