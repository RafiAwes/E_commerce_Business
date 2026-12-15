"use client";

import { useId } from "react";
import { ages, budgets, interests, occasions, recipients, type GiftAnswers } from "@/lib/gifts";
import { money } from "@/lib/shop";

function Choice({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string | number;
  options: { value: string | number; label: string }[];
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <div className="min-w-0 flex-1 basis-40">
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="field font-medium"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Ideas update as soon as an answer changes, so there is no submit button. */
export function GiftForm({
  answers,
  onChange,
}: {
  answers: GiftAnswers;
  onChange: (next: GiftAnswers) => void;
}) {
  const set = (patch: Partial<GiftAnswers>) => onChange({ ...answers, ...patch });
  const budgetOptions = budgets.some((b) => b.value === answers.budget)
    ? budgets
    : [{ value: answers.budget, label: `Up to ${money(answers.budget)}` }, ...budgets];

  return (
    <div
      role="group"
      aria-label="Describe who the gift is for"
      className="grid grid-cols-2 gap-3 md:flex md:gap-4"
    >
      <Choice
        label="Who is it for?"
        value={answers.who}
        options={recipients}
        onChange={(who) =>
          set({
            who: who as GiftAnswers["who"],
            // Start children on play, as few grown-up interests suit them.
            ...(who === "child" && answers.who !== "child" && { likes: "games" }),
          })
        }
      />
      {answers.who === "child" && (
        <Choice
          label="How old?"
          value={answers.age}
          options={ages}
          onChange={(age) => set({ age: Number(age) })}
        />
      )}
      <Choice
        label="What do they enjoy?"
        value={answers.likes}
        options={interests}
        onChange={(likes) => set({ likes: likes as GiftAnswers["likes"] })}
      />
      <Choice
        label="Occasion"
        value={answers.occasion}
        options={occasions}
        onChange={(occasion) => set({ occasion: occasion as GiftAnswers["occasion"] })}
      />
      <Choice
        label="Budget"
        value={answers.budget}
        options={budgetOptions}
        onChange={(budget) => set({ budget: Number(budget) })}
      />
    </div>
  );
}
