import { Banknote, Gift, Truck } from "lucide-react";
import Link from "next/link";
import { allCategories, allMoments, delivery, money } from "@/lib/shop";
import { Logo } from "./logo";

const promises = [
  {
    icon: Banknote,
    title: "Cash on delivery",
    text: "Pay the courier when your parcel arrives.",
  },
  {
    icon: Truck,
    title: "Clear delivery prices",
    text: `${money(delivery.dhaka.fee)} in Dhaka, ${delivery.dhaka.days}. ${money(delivery.outside.fee)} elsewhere, ${delivery.outside.days}.`,
  },
  { icon: Gift, title: "Gift notes", text: "Add a message to any parcel at checkout." },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-soft">
      <ul className="wrap grid gap-6 border-b border-line py-8 md:grid-cols-3">
        {promises.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex gap-3.5">
            <Icon className="mt-0.5 size-6 shrink-0 stroke-[1.6]" aria-hidden="true" />
            <p>
              <span className="block font-semibold">{title}</span>
              <span className="text-muted">{text}</span>
            </p>
          </li>
        ))}
      </ul>
      <div className="wrap grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-muted">
            Everyday things and good gifts, delivered across Bangladesh.
          </p>
          <p className="mt-4 text-sm text-muted">
            This is a preview shop. Products, prices and delivery fees are samples, and orders are
            not sent. Photos from{" "}
            <a href="https://unsplash.com" className="underline underline-offset-2">
              Unsplash
            </a>
            .
          </p>
        </div>
        <FooterList
          title="Shop"
          links={allCategories.map((c) => ({ href: `/category/${c.slug}`, label: c.name }))}
        />
        <FooterList
          title="Find a gift"
          links={[
            { href: "/gifts", label: "Gift finder" },
            ...allMoments.slice(0, 3).map((m) => ({ href: `/moments/${m.slug}`, label: m.name })),
          ]}
        />
      </div>
    </footer>
  );
}

function FooterList({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="inline-block py-1.5 text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
