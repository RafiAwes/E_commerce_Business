"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, useGSAP };

export const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Sends a copy of the product picture into the cart button. */
export function flyToCart(picture: HTMLElement | null | undefined) {
  const target = document.querySelector<HTMLElement>("[data-cart-target]");
  if (!picture || !target || calm()) return;

  const from = picture.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const size = Math.min(from.width, 220);
  const copy = picture.cloneNode(true) as HTMLElement;
  copy.removeAttribute("id");
  copy.setAttribute("aria-hidden", "true");
  Object.assign(copy.style, {
    position: "fixed",
    left: `${from.left + (from.width - size) / 2}px`,
    top: `${from.top + (from.height - size) / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: "8px",
    zIndex: "60",
    pointerEvents: "none",
  });
  document.body.append(copy);
  // Animations pause in background tabs, so a timer makes sure the copy never lingers.
  setTimeout(() => copy.remove(), 1000);

  const x = to.left + to.width / 2 - (from.left + from.width / 2);
  const y = to.top + to.height / 2 - (from.top + from.height / 2);
  gsap
    .timeline()
    // Different easing on each axis gives the arc.
    .to(copy, { x, duration: 0.6, ease: "power1.in" }, 0)
    .to(copy, { y, duration: 0.6, ease: "power2.out" }, 0)
    .to(copy, { scale: 0.1, duration: 0.6, ease: "power2.in" }, 0)
    .to(copy, { opacity: 0, duration: 0.12 }, 0.5)
    .fromTo(
      target,
      { scale: 1 },
      { scale: 1.1, duration: 0.14, yoyo: true, repeat: 1, clearProps: "transform" },
      0.55,
    );
}
