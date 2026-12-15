import type { Interest, Occasion, Product, Recipient } from "@/data/types";
import { allProducts, inStock, money } from "./shop";

export type GiftAnswers = {
  who: Recipient;
  /** Age in years; only used when shopping for a child. */
  age: number;
  occasion: Occasion;
  likes: Interest;
  /** Poisha. 0 means no limit. */
  budget: number;
};

type Choice<T> = { value: T; label: string; short: string };

/** `label` is shown in the form; `short` is used in reasons. */
export const recipients: Choice<Recipient>[] = [
  { value: "mum", label: "Mum", short: "mums" },
  { value: "dad", label: "Dad", short: "dads" },
  { value: "partner", label: "Partner", short: "partners" },
  { value: "sibling", label: "Brother or sister", short: "brothers and sisters" },
  { value: "friend", label: "Friend", short: "friends" },
  { value: "child", label: "Child", short: "children this age" },
  { value: "grandparent", label: "Grandparent", short: "grandparents" },
  { value: "colleague", label: "Colleague", short: "colleagues" },
  { value: "newparent", label: "New parent", short: "new parents" },
];

export const occasions: Choice<Occasion>[] = [
  { value: "birthday", label: "Birthday", short: "birthdays" },
  { value: "eid", label: "Eid", short: "Eid" },
  { value: "wedding", label: "Wedding", short: "weddings" },
  { value: "anniversary", label: "Anniversary", short: "anniversaries" },
  { value: "boishakh", label: "Pohela Boishakh", short: "Pohela Boishakh" },
  { value: "puja", label: "Durga Puja", short: "Durga Puja" },
  { value: "christmas", label: "Christmas", short: "Christmas" },
  { value: "newhome", label: "New home", short: "a new home" },
  { value: "thanks", label: "Thank you", short: "saying thank you" },
  { value: "any", label: "No special reason", short: "any day" },
];

export const interests: Choice<Interest>[] = [
  { value: "cooking", label: "Cooking", short: "cooking" },
  { value: "tech", label: "Gadgets", short: "gadgets" },
  { value: "beauty", label: "Self-care", short: "self-care" },
  { value: "reading", label: "Reading", short: "reading" },
  { value: "art", label: "Art and making", short: "art and making" },
  { value: "home", label: "Home and decor", short: "a lovely home" },
  { value: "games", label: "Games and play", short: "games and play" },
  { value: "outdoors", label: "Being outdoors", short: "being outdoors" },
  { value: "any", label: "A bit of everything", short: "a bit of everything" },
];

export const ages = [
  { value: 1, label: "1 to 3 years" },
  { value: 4, label: "4 to 5 years" },
  { value: 6, label: "6 to 8 years" },
  { value: 9, label: "9 to 12 years" },
];

export const budgets = [
  { value: 50_000, label: "Up to ৳500" },
  { value: 100_000, label: "Up to ৳1,000" },
  { value: 200_000, label: "Up to ৳2,000" },
  { value: 500_000, label: "Up to ৳5,000" },
  { value: 0, label: "No limit" },
];

export const defaultAnswers: GiftAnswers = {
  who: "mum",
  age: 6,
  occasion: "eid",
  likes: "cooking",
  budget: 200_000,
};

export const shortLabel = <T>(list: Choice<T>[], value: T) =>
  list.find((c) => c.value === value)?.short ?? "";

export type GiftPick = {
  product: Product;
  score: number;
  /** Answers this product fits. */
  matches: string[];
  /** What was relaxed to include it, if anything. */
  miss?: string;
};

export type GiftResult = {
  picks: GiftPick[];
  surprise?: GiftPick;
  more: GiftPick[];
  /** True when at least one of the three picks isn't a full match. */
  relaxed: boolean;
};

function rate(product: Product, a: GiftAnswers): GiftPick {
  const who = product.gift.for.includes(a.who);
  const likes = a.likes === "any" || product.gift.interests.includes(a.likes);
  const occasion = a.occasion === "any" || product.gift.occasions.includes(a.occasion);
  const overBy = a.budget ? product.price - a.budget : 0;

  const matches: string[] = [];
  if (likes && a.likes !== "any") matches.push(`For a love of ${shortLabel(interests, a.likes)}`);
  if (occasion && a.occasion !== "any")
    matches.push(`Right for ${shortLabel(occasions, a.occasion)}`);
  if (who) matches.push(`Suits ${shortLabel(recipients, a.who)}`);

  const miss =
    overBy > 0
      ? `${money(overBy)} over your budget`
      : !likes
        ? `Less about ${shortLabel(interests, a.likes)}`
        : !who
          ? `Not a usual pick for ${shortLabel(recipients, a.who)}`
          : undefined;

  return {
    product,
    matches,
    miss,
    score: (who ? 4 : 0) + (likes ? 3 : 0) + (occasion ? 2 : 0),
  };
}

/** Safety first: a child's gift must be rated for their age, and toys for small children stay out of adult results. */
function suitsAge(product: Product, a: GiftAnswers) {
  if (a.who === "child") {
    return Boolean(product.ages && product.ages[0] <= a.age && product.ages[1] >= a.age);
  }
  return true;
}

export function findGifts(a: GiftAnswers, catalogue: Product[] = allProducts): GiftResult {
  const suitable = catalogue.filter((p) => inStock(p) && suitsAge(p, a));
  const affordable = suitable.filter((p) => !a.budget || p.price <= a.budget);

  // Higher score first. On a tie, the pricier one, as it makes fuller use of the budget.
  const rated = affordable
    .map((p) => rate(p, a))
    .sort((x, y) => y.score - x.score || y.product.price - x.product.price);

  const exact = rated.filter((r) => !r.miss);
  const near = rated.filter((r) => r.miss && r.product.gift.for.includes(a.who));
  const picks = [...exact, ...near].slice(0, 3);

  // Too few within budget: show the closest ones above it, cheapest first, and say so.
  if (picks.length < 3) {
    const over = suitable
      .filter((p) => a.budget && p.price > a.budget && p.gift.for.includes(a.who))
      .sort((x, y) => x.price - y.price)
      .map((p) => rate(p, a));
    picks.push(...over.slice(0, 3 - picks.length));
  }

  const chosen = new Set(picks.map((p) => p.product.slug));
  const rest = [...exact, ...near].filter((r) => !chosen.has(r.product.slug));
  // The surprise suits the person but comes from outside the interest they named.
  const surprise =
    a.likes === "any" ? rest.at(-1) : rest.find((r) => !r.product.gift.interests.includes(a.likes));

  return {
    picks,
    surprise: surprise && { ...surprise, miss: undefined },
    more: rest.filter((r) => r !== surprise).slice(0, 8),
    relaxed: picks.some((p) => p.miss),
  };
}

const pick = <T extends string>(list: Choice<T>[], value: string | null, fallback: T) =>
  list.find((c) => c.value === value)?.value ?? fallback;

export function answersFromParams(params: URLSearchParams): GiftAnswers {
  const age = Number(params.get("age"));
  const budgetText = params.get("budget");
  const budget = Number(budgetText);
  return {
    who: pick(recipients, params.get("who"), defaultAnswers.who),
    occasion: pick(occasions, params.get("for"), defaultAnswers.occasion),
    likes: pick(interests, params.get("likes"), defaultAnswers.likes),
    age: ages.some((x) => x.value === age) ? age : defaultAnswers.age,
    budget:
      budgetText !== null && Number.isFinite(budget) && budget >= 0
        ? Math.round(budget * 100)
        : defaultAnswers.budget,
  };
}

export function answersToParams(a: GiftAnswers) {
  const params = new URLSearchParams({ who: a.who });
  if (a.who === "child") params.set("age", String(a.age));
  params.set("for", a.occasion);
  params.set("likes", a.likes);
  params.set("budget", String(a.budget / 100));
  return params.toString();
}
