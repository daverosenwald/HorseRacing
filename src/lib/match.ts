import { getDateIdeas } from "./dates";
import type { DateGoal, DatePrefs, ExcitementLevel, HowMet, ScoredIdea } from "./types";

const BUDGET_ORDER = ["free", "low", "medium", "high"] as const;

const GOAL_LABELS: Record<DateGoal, string> = {
  conversation: "Built for real conversation",
  active: "Keeps you moving",
  balanced: "Good mix of talk and activity",
  romantic: "Romantic energy",
  fun: "Light and playful",
};

const EXCITEMENT_LABELS: Record<ExcitementLevel, string> = {
  nervous: "Low-pressure for pre-date nerves",
  unsure: "Easy if you're on the fence",
  neutral: "Works at any energy level",
  excited: "Matches your excitement",
  "very-excited": "Worthy of the hype",
};

const MET_LABELS: Record<HowMet, string> = {
  "in-person": "Good when you've already met",
  "dating-app": "Solid for an app first meet",
  shadchan: "Works for a shidduch setup",
  friends: "Natural for a friend intro",
  other: "Fits your setup",
};

export function matchDates(prefs: DatePrefs, limit = 6): ScoredIdea[] {
  const maxBudgetIdx = BUDGET_ORDER.indexOf(prefs.budget);
  const lowExcitement =
    prefs.excitement === "nervous" || prefs.excitement === "unsure";
  const highExcitement =
    prefs.excitement === "excited" || prefs.excitement === "very-excited";

  const scored = getDateIdeas().map((idea) => {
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
      matchReasons.push("Fits your hashkafa");
    } else {
      score -= 25;
    }

    // Kosher — prefer exact match; never suggest looser than requested
    const KOSHER_ORDER = ["kosher", "glatt", "mehadrin", "chalav-yisrael"] as const;
    const prefKosherIdx = KOSHER_ORDER.indexOf(prefs.kosher);
    const ideaMaxKosher = Math.max(
      ...idea.kosher.map((k) => KOSHER_ORDER.indexOf(k)),
    );
    if (idea.kosher.includes(prefs.kosher)) {
      score += 16;
      matchReasons.push("Matches your kosher needs");
    } else if (ideaMaxKosher >= prefKosherIdx) {
      score += 8;
      matchReasons.push("Meets your kosher standard");
    } else {
      return null;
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

    // Budget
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

    // Date goal
    if (idea.dateGoals.includes(prefs.dateGoal)) {
      score += 15;
      matchReasons.push(GOAL_LABELS[prefs.dateGoal]);
    } else {
      score -= 8;
    }
    if (prefs.dateGoal === "conversation" && idea.activityLevel === "low") {
      score += 8;
    }
    if (prefs.dateGoal === "active" && idea.activityLevel !== "low") {
      score += 10;
    }
    if (prefs.dateGoal === "conversation" && idea.activityLevel === "high") {
      score -= 6;
    }
    if (prefs.dateGoal === "romantic" && idea.dateGoals.includes("romantic")) {
      score += 6;
    }

    // Excitement level
    if (idea.excitementFit.includes(prefs.excitement)) {
      score += 14;
      matchReasons.push(EXCITEMENT_LABELS[prefs.excitement]);
    } else {
      score -= 14;
    }
    if (lowExcitement) {
      if (idea.publicFriendly) score += 8;
      if (idea.times.includes("coffee")) score += 6;
      if (!idea.publicFriendly) score -= 18;
      if (idea.activityLevel === "high") score -= 5;
    }
    if (highExcitement) {
      if (idea.dateGoals.includes("romantic")) score += 5;
      if (idea.activityLevel === "high") score += 4;
    }

    // How you met
    if (idea.metVia.includes(prefs.howMet)) {
      score += 16;
      matchReasons.push(MET_LABELS[prefs.howMet]);
    } else {
      score -= 10;
    }
    if (prefs.howMet === "shadchan" && idea.publicFriendly) {
      score += 8;
    }
    if (prefs.howMet === "dating-app" && !idea.publicFriendly) {
      score -= 12;
    }
    if (prefs.howMet === "in-person" && idea.dateGoals.includes("romantic")) {
      score += 4;
    }

    if (prefs.shabbatFriendly && idea.shabbatFriendly) {
      score += 10;
      matchReasons.push("Shabbat-friendly");
    }
    if (prefs.publicSetting && idea.publicFriendly) {
      score += 6;
    }

    return {
      ...idea,
      score,
      matchReasons: [...new Set(matchReasons)].slice(0, 5),
    };
  }).filter((x): x is ScoredIdea => x !== null && x.score > 0);

  return scored.sort((a, b) => b.score - a.score).slice(0, limit);
}

export const DEFAULT_PREFS: DatePrefs = {
  region: "anywhere",
  cityDetail: "",
  observance: "yu-machmir",
  kosher: "glatt",
  personalities: ["cozy"],
  budget: "medium",
  time: "evening",
  dateNumber: "first",
  setting: "either",
  publicSetting: true,
  shabbatFriendly: false,
  dateGoal: "balanced",
  excitement: "neutral",
  howMet: "shadchan",
  story: "",
};
