"use client";

import { Share2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { answersFromParams, answersToParams, findGifts, type GiftAnswers } from "@/lib/gifts";
import { toast } from "@/lib/toast";
import { GiftForm } from "./gift-form";
import { GiftPicks, PickCard } from "./gift-picks";
import { ProductGrid } from "./product-card";

/** The address holds every answer, so a shared link opens the same ideas. */
export function GiftFinder() {
  const params = useSearchParams();
  const answers = answersFromParams(new URLSearchParams(params));
  const { picks, surprise, more, relaxed } = findGifts(answers);

  const update = (next: GiftAnswers) =>
    window.history.replaceState(null, "", `/gifts?${answersToParams(next)}`);

  async function share() {
    const url = `${location.origin}/gifts?${answersToParams(answers)}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Gift ideas from Shopend",
          text: "What do you think?",
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        toast("Link copied.");
      }
    } catch (error) {
      // Closing the share sheet isn't a problem worth reporting.
      if ((error as Error).name !== "AbortError") toast("Copy the address bar link to share.");
    }
  }

  return (
    <>
      <section className="bg-soft">
        <div className="wrap py-8 md:py-10">
          <h1 className="text-3xl md:text-4xl">Gift finder</h1>
          <p className="mt-1 mb-6 text-muted">
            Tell us about the person. Ideas update as you choose.
          </p>
          <GiftForm answers={answers} onChange={update} />
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <form
              className="flex items-end gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                const amount = Number(new FormData(e.currentTarget).get("amount"));
                if (amount > 0) update({ ...answers, budget: Math.round(amount) * 100 });
              }}
            >
              <div>
                <label htmlFor="amount" className="mb-1 block text-sm font-medium">
                  Or set an exact budget (৳)
                </label>
                <input
                  id="amount"
                  name="amount"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  required
                  placeholder="1500"
                  className="field w-40"
                />
              </div>
              <button className="btn btn-quiet">Set</button>
            </form>
            <button type="button" onClick={share} className="btn btn-quiet">
              <Share2 className="size-4.5" aria-hidden="true" />
              Share these ideas
            </button>
          </div>
        </div>
      </section>

      <section className="wrap mt-10" aria-labelledby="picks-title">
        <h2 id="picks-title" className="text-2xl md:text-3xl">
          {relaxed ? "The closest we have" : "Our top three"}
        </h2>
        <p className="mt-1 mb-6 text-muted" role="status">
          {relaxed
            ? "Not everything here fits all your answers. Each one says where it differs."
            : "Each one fits the person, what they enjoy and your budget."}
        </p>
        <GiftPicks picks={picks} eager />
      </section>

      {surprise && (
        <section
          className="wrap mt-16 grid items-center gap-6 md:grid-cols-[1fr_22rem] md:gap-12"
          aria-labelledby="surprise-title"
        >
          <div>
            <h2 id="surprise-title" className="mt-2 text-2xl md:text-3xl">
              Something they won&apos;t expect
            </h2>
            <p className="mt-2 max-w-prose text-muted">
              It still suits the person and your budget. It just comes from outside what you told us
              they enjoy.
            </p>
          </div>
          <PickCard pick={surprise} />
        </section>
      )}

      {more.length > 0 && (
        <section className="wrap mt-16" aria-labelledby="more-title">
          <h2 id="more-title" className="mb-6 text-2xl md:text-3xl">
            More ideas
          </h2>
          <ProductGrid products={more.map((m) => m.product)} />
        </section>
      )}
    </>
  );
}
