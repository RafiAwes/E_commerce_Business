export type CategorySlug = "home-kitchen" | "electronics" | "beauty" | "toys-gifts";

export type Recipient =
  | "mum"
  | "dad"
  | "partner"
  | "sibling"
  | "friend"
  | "child"
  | "grandparent"
  | "colleague"
  | "newparent";

export type Occasion =
  | "birthday"
  | "eid"
  | "wedding"
  | "anniversary"
  | "boishakh"
  | "puja"
  | "christmas"
  | "newhome"
  | "thanks"
  | "any";

export type Interest =
  "cooking" | "tech" | "beauty" | "reading" | "art" | "home" | "games" | "outdoors" | "any";

export type Variant = {
  id: string;
  name: string;
  hex: string;
  stock: number;
  /** Unsplash photo ids. The first is the main picture. */
  photos: string[];
};

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  /** The value for the category's own filter, such as "Kitchen" or "Skin". */
  facet: string;
  /** Poisha, so money is always a whole number. ৳1 = 100 poisha. */
  price: number;
  compareAt?: number;
  summary: string;
  goodFor: string[];
  notFor: string[];
  details: [label: string, value: string][];
  variants: Variant[];
  moments: string[];
  keywords: string;
  /** Suitable ages in years. Only set for children's products. */
  ages?: [min: number, max: number];
  gift: {
    for: Recipient[];
    occasions: Occasion[];
    interests: Interest[];
    reason: string;
  };
};

export type Category = {
  slug: CategorySlug;
  name: string;
  /** For menus, where space is tight. */
  short: string;
  blurb: string;
  facetLabel: string;
  photo: string;
};

export type Moment = {
  slug: string;
  name: string;
  line: string;
  photo: string;
};
