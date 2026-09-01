"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { DEFAULT_PREFS, matchDates } from "@/lib/match";
import {
  BUDGET_OPTIONS,
  DATE_GOAL_OPTIONS,
  DATE_NUMBER_OPTIONS,
  EXCITEMENT_OPTIONS,
  HOW_MET_OPTIONS,
  KOSHER_OPTIONS,
  OBSERVANCE_OPTIONS,
  PERSONALITY_OPTIONS,
  REGION_OPTIONS,
  SETTING_OPTIONS,
  TIME_OPTIONS,
} from "@/lib/options";
import type { DatePrefs, Personality, ScoredIdea } from "@/lib/types";

const FORM_STEPS = 5;
const STEPS = [
  "Where & practice",
  "Vibe",
  "Time & budget",
  "Stage",
  "Your situation",
  "Matches",
] as const;

function Chip({
  active,
  onClick,
  children,
  multi,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  multi?: boolean;
}) {
  return (
    <button
      type="button"
      data-active={active}
      aria-pressed={active}
      onClick={onClick}
      className={`option-chip rounded-xl border border-ink/15 bg-sand-bright px-4 py-3 text-left text-sm font-medium text-ink ${
        multi ? "" : "min-h-[3.25rem]"
      }`}
    >
      {children}
    </button>
  );
}

export function PlannerWizard() {
  const [step, setStep] = useState(0);
  const [prefs, setPrefs] = useState<DatePrefs>(DEFAULT_PREFS);
  const [results, setResults] = useState<ScoredIdea[] | null>(null);
  const [isPending, startTransition] = useTransition();

  const isResults = step === FORM_STEPS;
  const progress = ((step + 1) / (FORM_STEPS + 1)) * 100;

  const togglePersonality = (p: Personality) => {
    setPrefs((prev) => {
      const has = prev.personalities.includes(p);
      if (has && prev.personalities.length === 1) return prev;
      const personalities = has
        ? prev.personalities.filter((x) => x !== p)
        : [...prev.personalities, p].slice(0, 3);
      return { ...prev, personalities };
    });
  };

  const canNext = useMemo(() => {
    if (step === 1) return prefs.personalities.length > 0;
    return true;
  }, [step, prefs.personalities.length]);

  const runMatch = () => {
    startTransition(() => {
      const matched = matchDates(prefs, 6);
      setResults(matched);
      setStep(FORM_STEPS);
    });
  };

  const goNext = () => {
    if (step === FORM_STEPS - 1) {
      runMatch();
      return;
    }
    setStep((s) => Math.min(s + 1, FORM_STEPS));
  };

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="mb-8">
        <div className="mb-3 flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-olive-deep">
          <span className="shrink-0">
            {isResults
              ? "Results"
              : `Step ${step + 1} of ${FORM_STEPS}`}
          </span>
          <span className="truncate text-right normal-case tracking-normal text-ink/45">
            {STEPS[step]}
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-ink/10">
          <div
            className="progress-fill h-full rounded-full bg-honey"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {step === 0 && (
        <section className="animate-rise space-y-8">
          <header>
            <h1 className="font-display text-3xl text-ink sm:text-4xl">
              Where are you, and how do you practice?
            </h1>
            <p className="mt-2 text-ink/65">
              We’ll keep suggestions aligned with your community and kashrut.
            </p>
          </header>

          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-ink">Region</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {REGION_OPTIONS.map((opt) => (
                <Chip
                  key={opt.value}
                  active={prefs.region === opt.value}
                  onClick={() => setPrefs((p) => ({ ...p, region: opt.value }))}
                >
                  {opt.label}
                </Chip>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-ink">
              Religious level
            </legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {OBSERVANCE_OPTIONS.map((opt) => (
                <Chip
                  key={opt.value}
                  active={prefs.observance === opt.value}
                  onClick={() =>
                    setPrefs((p) => ({ ...p, observance: opt.value }))
                  }
                >
                  <span className="block">{opt.label}</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-70">
                    {opt.hint}
                  </span>
                </Chip>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-ink">
              Kosher needs
            </legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {KOSHER_OPTIONS.map((opt) => (
                <Chip
                  key={opt.value}
                  active={prefs.kosher === opt.value}
                  onClick={() => setPrefs((p) => ({ ...p, kosher: opt.value }))}
                >
                  {opt.label}
                </Chip>
              ))}
            </div>
          </fieldset>
        </section>
      )}

      {step === 1 && (
        <section className="animate-rise space-y-8">
          <header>
            <h1 className="font-display text-3xl text-ink sm:text-4xl">
              What’s the vibe?
            </h1>
            <p className="mt-2 text-ink/65">
              Pick up to three personality notes. We’ll lean into the overlap.
            </p>
          </header>

          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-ink">
              Personality
            </legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {PERSONALITY_OPTIONS.map((opt) => (
                <Chip
                  key={opt.value}
                  multi
                  active={prefs.personalities.includes(opt.value)}
                  onClick={() => togglePersonality(opt.value)}
                >
                  {opt.label}
                </Chip>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-ink">Setting</legend>
            <div className="grid grid-cols-3 gap-2">
              {SETTING_OPTIONS.map((opt) => (
                <Chip
                  key={opt.value}
                  active={prefs.setting === opt.value}
                  onClick={() => setPrefs((p) => ({ ...p, setting: opt.value }))}
                >
                  {opt.label}
                </Chip>
              ))}
            </div>
          </fieldset>

          <div className="space-y-3">
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-ink/15 bg-sand-bright px-4 py-3">
              <input
                type="checkbox"
                className="mt-1 accent-[var(--olive-deep)]"
                checked={prefs.publicSetting}
                onChange={(e) =>
                  setPrefs((p) => ({ ...p, publicSetting: e.target.checked }))
                }
              />
              <span>
                <span className="block text-sm font-semibold text-ink">
                  Keep it public
                </span>
                <span className="text-xs text-ink/60">
                  Prefer cafés, parks, and community spaces—helpful for early or
                  Orthodox dating.
                </span>
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-ink/15 bg-sand-bright px-4 py-3">
              <input
                type="checkbox"
                className="mt-1 accent-[var(--olive-deep)]"
                checked={prefs.shabbatFriendly}
                onChange={(e) =>
                  setPrefs((p) => ({
                    ...p,
                    shabbatFriendly: e.target.checked,
                  }))
                }
              />
              <span>
                <span className="block text-sm font-semibold text-ink">
                  Shabbat-friendly only
                </span>
                <span className="text-xs text-ink/60">
                  No tickets, screens, or errands—walks, meals, and community time.
                </span>
              </span>
            </label>
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="animate-rise space-y-8">
          <header>
            <h1 className="font-display text-3xl text-ink sm:text-4xl">
              How much time and spend?
            </h1>
            <p className="mt-2 text-ink/65">
              We’ll stay inside your window—no surprise three-hour dinners.
            </p>
          </header>

          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-ink">
              Time window
            </legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {TIME_OPTIONS.map((opt) => (
                <Chip
                  key={opt.value}
                  active={prefs.time === opt.value}
                  onClick={() => setPrefs((p) => ({ ...p, time: opt.value }))}
                >
                  <span className="block">{opt.label}</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-70">
                    {opt.hint}
                  </span>
                </Chip>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-ink">Spend</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {BUDGET_OPTIONS.map((opt) => (
                <Chip
                  key={opt.value}
                  active={prefs.budget === opt.value}
                  onClick={() => setPrefs((p) => ({ ...p, budget: opt.value }))}
                >
                  <span className="block">{opt.label}</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-70">
                    {opt.hint}
                  </span>
                </Chip>
              ))}
            </div>
          </fieldset>
        </section>
      )}

      {step === 3 && (
        <section className="animate-rise space-y-8">
          <header>
            <h1 className="font-display text-3xl text-ink sm:text-4xl">
              Which date is this?
            </h1>
            <p className="mt-2 text-ink/65">
              First dates stay light. Later ones can go deeper or celebratory.
            </p>
          </header>

          <fieldset>
            <legend className="sr-only">Date number</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {DATE_NUMBER_OPTIONS.map((opt) => (
                <Chip
                  key={opt.value}
                  active={prefs.dateNumber === opt.value}
                  onClick={() =>
                    setPrefs((p) => ({ ...p, dateNumber: opt.value }))
                  }
                >
                  <span className="block">{opt.label}</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-70">
                    {opt.hint}
                  </span>
                </Chip>
              ))}
            </div>
          </fieldset>
        </section>
      )}

      {step === 4 && (
        <section className="animate-rise space-y-8">
          <header>
            <h1 className="font-display text-3xl text-ink sm:text-4xl">
              What’s the story—and what do you want from this date?
            </h1>
            <p className="mt-2 text-ink/65">
              How you met and how you’re feeling changes what actually works.
            </p>
          </header>

          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-ink">
              How did you meet?
            </legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {HOW_MET_OPTIONS.map((opt) => (
                <Chip
                  key={opt.value}
                  active={prefs.howMet === opt.value}
                  onClick={() => setPrefs((p) => ({ ...p, howMet: opt.value }))}
                >
                  <span className="block">{opt.label}</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-70">
                    {opt.hint}
                  </span>
                </Chip>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-ink">
              How are you feeling about this date?
            </legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {EXCITEMENT_OPTIONS.map((opt) => (
                <Chip
                  key={opt.value}
                  active={prefs.excitement === opt.value}
                  onClick={() =>
                    setPrefs((p) => ({ ...p, excitement: opt.value }))
                  }
                >
                  <span className="block">{opt.label}</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-70">
                    {opt.hint}
                  </span>
                </Chip>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-ink">
              What are you looking for in the date?
            </legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {DATE_GOAL_OPTIONS.map((opt) => (
                <Chip
                  key={opt.value}
                  active={prefs.dateGoal === opt.value}
                  onClick={() =>
                    setPrefs((p) => ({ ...p, dateGoal: opt.value }))
                  }
                >
                  <span className="block">{opt.label}</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-70">
                    {opt.hint}
                  </span>
                </Chip>
              ))}
            </div>
          </fieldset>
        </section>
      )}

      {isResults && results && (
        <section className="animate-rise space-y-6">
          <header>
            <h1 className="font-display text-3xl text-ink sm:text-4xl">
              Your matched dates
            </h1>
            <p className="mt-2 text-ink/65">
              {results.length > 0
                ? `${results.length} ideas ranked for your preferences—including how you met and what you want from the night.`
                : "No strong matches—try widening spend, time, or Shabbat filters."}
            </p>
          </header>

          <ul className="space-y-4">
            {results.map((idea, i) => (
              <li
                key={idea.id}
                className="result-card rounded-2xl border border-ink/10 bg-sand-bright p-5 sm:p-6"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-xl text-ink sm:text-2xl">
                    {idea.title}
                  </h2>
                  <p className="text-xs font-semibold uppercase tracking-wide text-olive-deep">
                    {idea.durationLabel} · {idea.spendLabel}
                  </p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  {idea.summary}
                </p>
                <p className="mt-3 text-sm text-ink/90">
                  <span className="font-semibold">Why it fits: </span>
                  {idea.whyItWorks}
                </p>
                {idea.matchReasons.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {idea.matchReasons.map((reason) => (
                      <li
                        key={reason}
                        className="rounded-full bg-olive/15 px-3 py-1 text-xs font-medium text-olive-deep"
                      >
                        {reason}
                      </li>
                    ))}
                  </ul>
                )}
                <ul className="mt-4 space-y-1 border-t border-ink/8 pt-3 text-sm text-ink/65">
                  {idea.tips.map((tip) => (
                    <li key={tip}>· {tip}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setResults(null);
                setStep(0);
              }}
              className="rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold text-ink hover:bg-sand"
            >
              Start over
            </button>
            <button
              type="button"
              onClick={() => {
                setResults(null);
                setStep(4);
              }}
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-sand-bright hover:bg-ink-soft"
            >
              Tweak preferences
            </button>
          </div>
        </section>
      )}

      {!isResults && (
        <div className="mt-10 flex items-center justify-between gap-3">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="text-sm font-medium text-ink/60 hover:text-ink"
            >
              Back
            </button>
          ) : (
            <Link href="/" className="text-sm font-medium text-ink/60 hover:text-ink">
              Home
            </Link>
          )}
          <button
            type="button"
            disabled={!canNext || isPending}
            onClick={goNext}
            className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-sand-bright transition hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-40"
          >
            {step === FORM_STEPS - 1
              ? isPending
                ? "Matching…"
                : "See matches"
              : "Continue"}
          </button>
        </div>
      )}
    </div>
  );
}
