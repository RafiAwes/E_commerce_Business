"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { calm, gsap, useGSAP } from "@/lib/motion";
import { photo } from "@/lib/shop";

const side = [
  {
    href: "/category/electronics?type=Sound",
    photo: "1618366712010-f4ae9c647dcb",
    title: "Headphones and speakers",
    action: "Shop sound",
  },
  {
    href: "/gifts",
    photo: "1707944145479-12755f0434d8",
    title: "A good gift in a minute",
    action: "Open the gift finder",
  },
];

export function Hero() {
  const area = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (calm()) return;
      gsap.from("img", { scale: 1.05, duration: 1.4, stagger: 0.08, ease: "power3.out" });
    },
    { scope: area },
  );

  return (
    <section
      ref={area}
      className="wrap grid gap-4 pt-4 md:pt-6 lg:h-[34rem] lg:grid-cols-[2fr_1fr]"
      aria-labelledby="hero-title"
    >
      <div className="relative flex min-h-[26rem] items-end overflow-hidden rounded-lg bg-night text-white">
        <Image
          src={photo("1724582586529-62622e50c0b3", "3:2")}
          alt=""
          fill
          sizes="(min-width: 1024px) 66vw, 100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-transparent" />
        <div className="relative max-w-xl p-6 md:p-10">
          <h1 id="hero-title" className="text-4xl md:text-5xl">
            Make home feel finished
          </h1>
          <p className="mt-2 text-lg">
            Lamps, throws and kitchen basics. Pay in cash when they arrive.
          </p>
          <Link
            href="/category/home-kitchen"
            className="btn mt-5 bg-white text-night hover:bg-white/85"
          >
            Shop home and kitchen
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:min-h-0 lg:grid-cols-1 lg:grid-rows-2">
        {side.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="group relative flex min-h-52 items-end overflow-hidden rounded-lg bg-night text-white lg:min-h-0"
          >
            <Image
              src={photo(s.photo, "4:3")}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, 50vw"
              loading="eager"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-transparent" />
            <span className="relative p-4 md:p-6">
              <span className="block text-lg leading-tight font-semibold md:text-xl">
                {s.title}
              </span>
              <span className="mt-1 inline-block underline underline-offset-4 group-hover:no-underline">
                {s.action}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
