import type { Metadata } from "next";
import { MomentCard } from "@/components/moment-card";
import { allMoments } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Shop by moment",
  description: "Eid gifts, load-shedding evenings, monsoon tea and more, gathered by occasion.",
};

export default function MomentsPage() {
  return (
    <div className="wrap pt-8 md:pt-10">
      <h1 className="text-3xl md:text-4xl">Shop by moment</h1>
      <p className="mt-2 mb-8 max-w-prose text-lg text-muted">
        Pick what&apos;s coming up, and we&apos;ll gather what helps.
      </p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {allMoments.map((m) => (
          <li key={m.slug}>
            <MomentCard moment={m} />
          </li>
        ))}
      </ul>
    </div>
  );
}
