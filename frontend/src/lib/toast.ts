"use client";

import { useSyncExternalStore } from "react";

type Toast = { text: string; cart: boolean };

let message: Toast | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();
const emit = (next: Toast | null) => {
  message = next;
  listeners.forEach((fn) => fn());
};

/** `cart` adds a "View cart" button to the message. */
export function toast(text: string, cart = false) {
  clearTimeout(timer);
  emit({ text, cart });
  timer = setTimeout(() => emit(null), 4000);
}

export const useToast = () =>
  useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    () => message,
    () => null,
  );
