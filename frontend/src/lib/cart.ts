"use client";

import { useSyncExternalStore } from "react";
import { getProduct } from "./shop";

export type CartLine = { slug: string; variantId: string; qty: number };
type CartState = { lines: CartLine[]; open: boolean };

const KEY = "shopend.cart";
const empty: CartState = { lines: [], open: false };
let state: CartState = empty;
let loaded = false;
const listeners = new Set<() => void>();

export const stockFor = (slug: string, variantId: string) =>
  getProduct(slug)?.variants.find((v) => v.id === variantId)?.stock ?? 0;

/** Drops anything that no longer exists and caps quantities at what's in stock. */
export function cleanLines(input: unknown): CartLine[] {
  if (!Array.isArray(input)) return [];
  return input.flatMap((line) => {
    if (typeof line?.slug !== "string" || typeof line?.variantId !== "string") return [];
    const qty = Math.min(Math.floor(Number(line.qty)) || 0, stockFor(line.slug, line.variantId));
    return qty > 0 ? [{ slug: line.slug, variantId: line.variantId, qty }] : [];
  });
}

function read() {
  try {
    return cleanLines(JSON.parse(localStorage.getItem(KEY) ?? "[]"));
  } catch {
    return [];
  }
}

function set(next: CartState) {
  const changed = next.lines !== state.lines;
  state = next;
  if (changed) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state.lines));
    } catch {
      // Private browsing can block storage; the cart still works until the page closes.
    }
  }
  listeners.forEach((fn) => fn());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    state = { ...state, lines: read() };
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function snapshot() {
  if (!loaded) {
    loaded = true;
    state = { lines: read(), open: false };
  }
  return state;
}

const same = (line: CartLine, slug: string, variantId: string) =>
  line.slug === slug && line.variantId === variantId;

export const cart = {
  /** Returns false when every item in stock is already in the cart. */
  add(slug: string, variantId: string, qty = 1) {
    const { lines } = snapshot();
    const current = lines.find((l) => same(l, slug, variantId))?.qty ?? 0;
    const next = Math.min(current + qty, stockFor(slug, variantId));
    if (next <= current) return false;
    set({
      ...state,
      lines: current
        ? lines.map((l) => (same(l, slug, variantId) ? { ...l, qty: next } : l))
        : [...lines, { slug, variantId, qty: next }],
    });
    return true;
  },
  setQty(slug: string, variantId: string, qty: number) {
    const next = Math.min(qty, stockFor(slug, variantId));
    set({
      ...state,
      lines:
        next > 0
          ? state.lines.map((l) => (same(l, slug, variantId) ? { ...l, qty: next } : l))
          : state.lines.filter((l) => !same(l, slug, variantId)),
    });
  },
  clear: () => set({ ...state, lines: [] }),
  setOpen: (open: boolean) => set({ ...state, open }),
};

export function useCart() {
  const { lines, open } = useSyncExternalStore(subscribe, snapshot, () => empty);
  const items = lines.flatMap((line) => {
    const product = getProduct(line.slug);
    const variant = product?.variants.find((v) => v.id === line.variantId);
    return product && variant ? [{ ...line, product, variant }] : [];
  });
  return {
    items,
    open,
    count: items.reduce((sum, i) => sum + i.qty, 0),
    subtotal: items.reduce((sum, i) => sum + i.qty * i.product.price, 0),
  };
}

const never = () => () => {};
/** False while the server's HTML is showing, so saved data never flashes in wrong. */
export const useReady = () =>
  useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
