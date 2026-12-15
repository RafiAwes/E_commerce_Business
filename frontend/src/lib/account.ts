"use client";

import { useSyncExternalStore } from "react";
import { z } from "zod";
import { mobileSchema } from "./order";

// Sample accounts. Nothing here checks a password: Django will do that, and will
// keep the login in a secure cookie. Until then passwords are never stored or sent.

const email = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email("Enter your email, like name@example.com."));

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password."),
});
const newPassword = z
  .string()
  .min(8, "Use at least 8 characters.")
  .max(128, "Use 128 characters or fewer.");

export const forgotSchema = z.object({ email });
export const resetSchema = z.object({ password: newPassword });
export const registerSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name."),
  email,
  mobile: mobileSchema,
  password: newPassword,
});

/** Name and mobile are empty after a sample login, as only registering asks for them. */
const userSchema = z.object({ name: z.string(), email: z.string(), mobile: z.string() });
export type User = z.output<typeof userSchema>;

const KEY = "shopend.user";
let user: User | null | undefined;
const listeners = new Set<() => void>();

function snapshot() {
  if (user === undefined) {
    try {
      user = userSchema.safeParse(JSON.parse(sessionStorage.getItem(KEY) ?? "null")).data ?? null;
    } catch {
      user = null;
    }
  }
  return user;
}

function set(next: User | null) {
  user = next;
  try {
    // Session storage, so details don't stay behind on a shared computer.
    if (next) sessionStorage.setItem(KEY, JSON.stringify(next));
    else sessionStorage.removeItem(KEY);
  } catch {
    // Without storage, the login lasts until the page is reloaded.
  }
  listeners.forEach((fn) => fn());
}

export const account = {
  logIn: ({ name, email, mobile }: User) => set({ name, email, mobile }),
  logOut: () => set(null),
};

export const useAccount = () =>
  useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    snapshot,
    () => null,
  );

/** Where to go after logging in. Only pages of this shop are allowed. */
export function safeNext(next: string | null) {
  if (!next?.startsWith("/")) return "/";
  try {
    const url = new URL(next, "http://shop.invalid");
    if (
      url.origin !== "http://shop.invalid" ||
      /^\/(login|register|forgot-password|reset-password)\b/.test(url.pathname)
    )
      return "/";
    return url.pathname + url.search;
  } catch {
    return "/";
  }
}
