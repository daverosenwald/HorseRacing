import { DATE_IDEAS } from "./dates";
import type { DatePrefs, ScoredIdea } from "./types";

const BUDGET_ORDER = ["free", "low", "medium", "high"] as const;

export function matchDates(prefs: DatePrefs, limit = 6): ScoredIdea[] {
  const maxBudgetIdx = BUDGET_ORDER.indexOf(prefs.budget);

  const scored = DATE_IDEAS.map((idea) => {
    let score = 0;
    const matchReasons: string[] = [];

    // Hard filters
    if (prefs.shabbatFriendly && !idea.shabbatFriendly) {
      return null;
    }
    if (prefs.publicSetting && !idea.publicFriendly) {
      return null;
    }
    if (
      prefs.setting !== "either" &&
      idea.setting !== "either" &&
      idea.setting !== prefs.setting
    ) {
      return null;
    }

    // Region
    if (
      prefs.region === "anywhere" ||
      idea.regions.includes("anywhere") ||
      idea.regions.includes(prefs.region)
    ) {
      score += 12;
      if (prefs.region !== "anywhere" && idea.regions.includes(prefs.region)) {
        matchReasons.push("Works in your city");
        score += 6;
      }
    } else {
      return null;
    }

    // Observance
    if (idea.observances.includes(prefs.observance)) {
      score += 18;
      matchReasons.push("Fits your religious level");
    } else {
      score -= 25;
    }

    // Kosher
    if (idea.kosher.includes(prefs.kosher)) {
      score += 16;
      matchReasons.push("Matches your kosher needs");
    } else {
      // Glatt/kosher users shouldn't get flexible-only ideas
      const strict =
        prefs.kosher === "kosher" || prefs.kosher === "glatt";
      if (strict && !idea.kosher.includes("kosher") && !idea.kosher.includes("glatt")) {
        return null;
      }
      score -= 10;
    }

    // Personality overlap
    const overlap = idea.personalities.filter((p) =>
      prefs.personalities.includes(p),
    );
    if (overlap.length > 0) {
      score += overlap.length * 10;
      matchReasons.push(`Matches your ${overlap[0]} side`);
    } else if (prefs.personalities.length > 0) {
      score -= 8;
    }

    // Budget: idea must be at or under preferred spend
    const ideaMax = Math.max(
      ...idea.budgets.map((b) => BUDGET_ORDER.indexOf(b)),
    );
    const ideaMin = Math.min(
      ...idea.budgets.map((b) => BUDGET_ORDER.indexOf(b)),
    );
    if (ideaMin > maxBudgetIdx) {
      return null;
    }
    if (idea.budgets.includes(prefs.budget) || ideaMax <= maxBudgetIdx) {
      score += 10;
      matchReasons.push("Within your spend");
    }

    // Time window
    if (idea.times.includes(prefs.time)) {
      score += 14;
      matchReasons.push("Fits your time window");
    } else {
      score -= 6;
    }

    // Date number
    if (idea.dateNumbers.includes(prefs.dateNumber)) {
      score += 16;
      matchReasons.push(
        prefs.dateNumber === "first"
          ? "Great for a first date"
          : prefs.dateNumber === "special"
            ? "Special-occasion worthy"
            : "Right for where you are",
      );
    } else {
      score -= 12;
    }

    if (prefs.shabbatFriendly && idea.shabbatFriendly) {
      score += 10;
      matchReasons.push("Shabbat-friendly");
    }
    if (prefs.publicSetting && idea.publicFriendly) {
      score += 6;
    }

    return { ...idea, score, matchReasons: [...new Set(matchReasons)].slice(0, 4) };
  }).filter((x): x is ScoredIdea => x !== null && x.score > 0);

  return scored.sort((a, b) => b.score - a.score).slice(0, limit);
}

export const DEFAULT_PREFS: DatePrefs = {
  region: "anywhere",
  observance: "traditional",
  kosher: "kosher-style",
  personalities: ["cozy"],
  budget: "medium",
  time: "evening",
  dateNumber: "first",
  setting: "either",
  publicSetting: true,
  shabbatFriendly: false,
};
