"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("shopend.theme", dark ? "dark" : "light");
    } catch {
      // The theme still changes for this visit.
    }
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark"
      className="grid size-12 place-items-center rounded-md hover:bg-soft"
    >
      <Moon className="size-6 dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-6 dark:block" aria-hidden="true" />
    </button>
  );
}
