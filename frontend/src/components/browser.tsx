"use client";

import { SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Dialog } from "radix-ui";
import { useState } from "react";
import type { CategorySlug } from "@/data/types";
import { browse, getCategory, sortOptions, type Filters } from "@/lib/shop";
import { ProductGrid } from "./product-card";

const PAGE = 12;

/** Filters live in the address, so back, refresh and shared links all work. */
export function Browser({ category }: { category?: CategorySlug }) {
  const path = usePathname();
  const params = useSearchParams();
  const [shown, setShown] = useState({ key: "", count: PAGE });

  const filters: Filters = {
    q: params.get("q") ?? "",
    category: category ?? getCategory(params.get("category") ?? "")?.slug ?? "",
    facets: params.getAll("type"),
    price: params.get("price") ?? "",
    available: params.has("available"),
    sale: params.has("sale"),
    sort: params.get("sort") ?? "best",
  };
  const found = browse(filters);
  const key = params.toString();
  const count = shown.key === key ? shown.count : PAGE;
  const visible = found.results.slice(0, count);
  const active =
    filters.facets.length +
    Number(!category && Boolean(filters.category)) +
    Number(Boolean(filters.price)) +
    Number(filters.available) +
    Number(filters.sale);

  function change(edit: (next: URLSearchParams) => void) {
    const next = new URLSearchParams(params);
    edit(next);
    const text = next.toString();
    window.history.replaceState(null, "", text ? `${path}?${text}` : path);
  }
  const clear = () =>
    change((p) => ["category", "type", "price", "available", "sale"].forEach((k) => p.delete(k)));

  const panel = (
    <FilterPanel
      found={found}
      filters={filters}
      change={change}
      lockedCategory={Boolean(category)}
    />
  );

  return (
    <div className="grid gap-x-10 lg:grid-cols-[14rem_1fr]">
      <aside aria-label="Filters" className="hidden lg:block">
        {panel}
        {active > 0 && (
          <button type="button" onClick={clear} className="link mt-4 min-h-11">
            Clear filters
          </button>
        )}
      </aside>

      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="text-muted">
            {found.results.length} {found.results.length === 1 ? "product" : "products"}
          </p>
          <div className="flex gap-2">
            <Dialog.Root>
              <Dialog.Trigger className="btn btn-quiet px-4 lg:hidden">
                <SlidersHorizontal className="size-5" aria-hidden="true" />
                Filters{active > 0 && ` (${active})`}
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="shade fixed inset-0 z-40 bg-black/50" />
                <Dialog.Content
                  aria-describedby={undefined}
                  className="sheet fixed inset-y-0 right-0 z-50 flex w-[min(24rem,100%)] flex-col bg-page outline-none"
                >
                  <div className="flex items-center justify-between border-b border-line px-5 py-3">
                    <Dialog.Title className="text-2xl">Filters</Dialog.Title>
                    <Dialog.Close
                      aria-label="Close filters"
                      className="grid size-12 place-items-center rounded-md hover:bg-soft"
                    >
                      <X className="size-6" aria-hidden="true" />
                    </Dialog.Close>
                  </div>
                  <div className="flex-1 overflow-y-auto p-5">{panel}</div>
                  <div className="flex gap-3 border-t border-line p-5">
                    <button type="button" onClick={clear} className="btn btn-quiet">
                      Clear
                    </button>
                    <Dialog.Close className="btn btn-primary flex-1">
                      Show {found.results.length}{" "}
                      {found.results.length === 1 ? "product" : "products"}
                    </Dialog.Close>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
            <label>
              <span className="sr-only">Sort by</span>
              <select
                value={filters.sort}
                onChange={(e) =>
                  change((p) =>
                    e.target.value === "best" ? p.delete("sort") : p.set("sort", e.target.value),
                  )
                }
                className="field"
              >
                {sortOptions.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {visible.length ? (
          <ProductGrid products={visible} eager={4} layout="beside" />
        ) : (
          <div className="rounded-lg bg-soft p-7 md:p-12">
            <h2 className="text-2xl">
              {filters.q ? `We couldn't find “${filters.q}”` : "Nothing fits all those filters"}
            </h2>
            <p className="mt-2 max-w-prose text-lg text-muted">
              {active > 0
                ? "Removing a filter usually helps."
                : "Try a simpler word, such as “lamp” or “soap”. If it's a gift, describe the person instead."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {active > 0 && (
                <button type="button" onClick={clear} className="btn btn-primary">
                  Clear filters
                </button>
              )}
              <Link href="/gifts" className={`btn ${active > 0 ? "btn-quiet" : "btn-primary"}`}>
                Use the gift finder
              </Link>
              <Link href="/shop" className="btn btn-quiet">
                See everything
              </Link>
            </div>
          </div>
        )}

        {found.results.length > count && (
          <div className="mt-12 text-center">
            <p className="mb-3 text-muted">
              Showing {visible.length} of {found.results.length}
            </p>
            <button
              type="button"
              onClick={() => setShown({ key, count: count + PAGE })}
              className="btn btn-quiet"
            >
              Show more
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

type PanelProps = {
  found: ReturnType<typeof browse>;
  filters: Filters;
  change: (edit: (next: URLSearchParams) => void) => void;
  lockedCategory: boolean;
};

function FilterPanel({ found, filters, change, lockedCategory }: PanelProps) {
  const current = getCategory(filters.category);
  return (
    <div className="space-y-6">
      {!lockedCategory && (
        <FilterGroup title="Category">
          {found.categories.map((c) => (
            <Option
              key={c.slug}
              label={c.name}
              count={c.count}
              checked={filters.category === c.slug}
              onChange={(on) =>
                change((p) => {
                  p.delete("type");
                  if (on) p.set("category", c.slug);
                  else p.delete("category");
                })
              }
            />
          ))}
        </FilterGroup>
      )}
      {current && (
        <FilterGroup title={current.facetLabel}>
          {found.facets.map((f) => (
            <Option
              key={f.name}
              label={f.name}
              count={f.count}
              checked={filters.facets.includes(f.name)}
              onChange={(on) =>
                change((p) => (on ? p.append("type", f.name) : p.delete("type", f.name)))
              }
            />
          ))}
        </FilterGroup>
      )}
      <FilterGroup title="Price">
        {found.prices.map((b) => (
          <Option
            key={b.id}
            label={b.label}
            count={b.count}
            checked={filters.price === b.id}
            onChange={(on) => change((p) => (on ? p.set("price", b.id) : p.delete("price")))}
          />
        ))}
      </FilterGroup>
      <FilterGroup title="More">
        <Option
          label="In stock"
          count={found.availableCount}
          checked={filters.available}
          onChange={(on) => change((p) => (on ? p.set("available", "1") : p.delete("available")))}
        />
        <Option
          label="On sale"
          count={found.saleCount}
          checked={filters.sale}
          onChange={(on) => change((p) => (on ? p.set("sale", "1") : p.delete("sale")))}
        />
      </FilterGroup>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-1 font-semibold">{title}</legend>
      {children}
    </fieldset>
  );
}

function Option({
  label,
  count,
  checked,
  onChange,
}: {
  label: string;
  count: number;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  const unavailable = count === 0 && !checked;
  return (
    <label
      className={`flex min-h-11 items-center gap-3 lg:min-h-9 ${unavailable ? "cursor-not-allowed opacity-45" : ""}`}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={unavailable}
        onChange={(e) => onChange(e.target.checked)}
        className="size-4.5 accent-brand"
      />
      <span className="flex-1 leading-tight">{label}</span>
      <span className="text-sm text-muted">{count}</span>
    </label>
  );
}
