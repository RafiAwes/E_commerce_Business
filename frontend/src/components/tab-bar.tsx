"use client";

import { CalendarHeart, Gift, House, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Home", icon: House },
  { href: "/shop", label: "Shop", icon: LayoutGrid },
  { href: "/gifts", label: "Gift finder", icon: Gift },
  { href: "/moments", label: "Moments", icon: CalendarHeart },
];

/** Phone navigation, within reach of a thumb. */
export function TabBarLinks({ path }: { path: string }) {
  return (
    <nav
      aria-label="Quick links"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-page pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-4">
        {tabs.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={path === href ? "page" : undefined}
              className="flex min-h-15 flex-col items-center justify-center gap-0.5 text-xs font-medium text-muted aria-[current]:text-brand"
            >
              <Icon className="size-5.5" aria-hidden="true" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function TabBar() {
  return <TabBarLinks path={usePathname()} />;
}
