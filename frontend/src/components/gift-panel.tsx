"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { answersToParams, defaultAnswers, findGifts } from "@/lib/gifts";
import { GiftForm } from "./gift-form";
import { GiftPicks } from "./gift-picks";

/** The gift finder in short, for the home page. */
export function GiftPanel() {
  const [answers, setAnswers] = useState(defaultAnswers);
  const { picks } = findGifts(answers);

  return (
    <section className="mt-16 bg-soft py-12 md:mt-20 md:py-16" aria-labelledby="gift-title">
      <div className="wrap">
        <h2 id="gift-title" className="text-2xl md:text-3xl">
          Buying for someone else?
        </h2>
        <p className="mt-1 mb-6 text-muted">
          Tell us a little about them and we&apos;ll suggest three gifts.
        </p>
        <GiftForm answers={answers} onChange={setAnswers} />
        <div className="mt-6">
          <h3 className="sr-only">Gift ideas</h3>
          <GiftPicks picks={picks} />
        </div>
        <Link
          href={`/gifts?${answersToParams(answers)}`}
          className="link mt-5 inline-flex min-h-11 items-center gap-2"
        >
          See more ideas for this gift
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
