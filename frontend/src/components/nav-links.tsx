"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLink = { href: string; label: string; sale?: boolean };

export function NavList({ links, path }: { links: NavLink[]; path: string }) {
  return (
    <ul className="wrap flex gap-7">
      {links.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            aria-current={path === l.href ? "page" : undefined}
            className={`flex min-h-11 items-center border-b-2 border-transparent font-medium hover:border-ink aria-[current]:border-brand ${l.sale ? "text-accent" : ""}`}
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function NavLinks({ links }: { links: NavLink[] }) {
  return <NavList links={links} path={usePathname()} />;
}
