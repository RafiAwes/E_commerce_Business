"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import { money, searchProducts } from "@/lib/shop";
import { Art } from "./art";

type Suggestion = { slug: string; name: string; price: number; image: string };

export function SearchBox({ suggestions }: { suggestions: Suggestion[] }) {
  const router = useRouter();
  const listId = useId();
  const box = useRef<HTMLFormElement>(null);
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const found = text.trim().length > 1 ? searchProducts(text).slice(0, 5) : [];
  const matches = found.flatMap((p) => suggestions.find((s) => s.slug === p.slug) ?? []);
  const showing = open && matches.length > 0;

  function go(href: string) {
    setOpen(false);
    setActive(-1);
    (document.activeElement as HTMLElement | null)?.blur();
    router.push(href);
  }

  return (
    <form
      ref={box}
      role="search"
      className="relative"
      onSubmit={(e) => {
        e.preventDefault();
        if (showing && matches[active]) {
          setText("");
          go(`/product/${matches[active].slug}`);
        } else go(text.trim() ? `/shop?q=${encodeURIComponent(text.trim())}` : "/shop");
      }}
      onBlur={(e) => {
        if (!box.current?.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <Search
        className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
      <input
        type="search"
        enterKeyHint="search"
        role="combobox"
        aria-label="Search products"
        aria-expanded={showing}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={showing && active >= 0 ? `${listId}-${active}` : undefined}
        placeholder="Search products"
        autoComplete="off"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
          if (!showing || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
          e.preventDefault();
          const step = e.key === "ArrowDown" ? 1 : -1;
          setActive((i) => (i + step + matches.length + 1) % (matches.length + 1));
        }}
        className="field pl-11"
      />
      <ul
        id={listId}
        role="listbox"
        aria-label="Suggestions"
        hidden={!showing}
        className="absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-md border border-line bg-card p-1.5 shadow-lg"
      >
        {matches.map((m, i) => (
          <li
            key={m.slug}
            id={`${listId}-${i}`}
            role="option"
            aria-selected={i === active}
            // Keeps focus in the input so the list doesn't close before the click lands.
            onMouseDown={(e) => e.preventDefault()}
            onMouseEnter={() => setActive(i)}
            onClick={() => {
              setText("");
              go(`/product/${m.slug}`);
            }}
            className="flex cursor-pointer items-center gap-3 rounded-md p-2 aria-selected:bg-soft"
          >
            <span className="size-12 shrink-0 overflow-hidden rounded-lg">
              <Art src={m.image} alt="" sizes="48px" />
            </span>
            <span className="flex-1 leading-tight font-medium">{m.name}</span>
            <span className="text-muted">{money(m.price)}</span>
          </li>
        ))}
      </ul>
    </form>
  );
}
