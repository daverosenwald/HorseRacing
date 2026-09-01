import type {
  ActivityLevel,
  DateGoal,
  ExcitementLevel,
  HowMet,
} from "./types";

export type DateContextMeta = {
  dateGoals: DateGoal[];
  activityLevel: ActivityLevel;
  excitementFit: ExcitementLevel[];
  metVia: HowMet[];
};

/** Per-idea context metadata for goal, energy, excitement, and how-you-met matching. */
export const DATE_CONTEXT: Record<string, DateContextMeta> = {
  "museum-wander": {
    dateGoals: ["conversation", "balanced"],
    activityLevel: "low",
    excitementFit: ["nervous", "unsure", "neutral", "excited"],
    metVia: ["dating-app", "shadchan", "friends", "in-person", "other"],
  },
  "shuk-style-market": {
    dateGoals: ["active", "balanced", "fun", "conversation"],
    activityLevel: "medium",
    excitementFit: ["neutral", "excited", "very-excited"],
    metVia: ["in-person", "friends", "dating-app", "other"],
  },
  "shabbat-walk": {
    dateGoals: ["conversation", "romantic", "balanced"],
    activityLevel: "low",
    excitementFit: ["unsure", "neutral", "excited", "very-excited"],
    metVia: ["friends", "shadchan", "in-person", "other"],
  },
  "kosher-tasting-menu": {
    dateGoals: ["romantic", "conversation"],
    activityLevel: "low",
    excitementFit: ["excited", "very-excited", "neutral"],
    metVia: ["in-person", "friends", "dating-app", "shadchan", "other"],
  },
  "bookstore-browse": {
    dateGoals: ["conversation", "balanced"],
    activityLevel: "low",
    excitementFit: ["nervous", "unsure", "neutral", "excited"],
    metVia: ["dating-app", "shadchan", "friends", "in-person", "other"],
  },
  "hebrew-jam": {
    dateGoals: ["fun", "active", "balanced"],
    activityLevel: "medium",
    excitementFit: ["excited", "very-excited", "neutral"],
    metVia: ["friends", "in-person", "dating-app", "other"],
  },
  "hike-and-thermos": {
    dateGoals: ["active", "conversation", "balanced"],
    activityLevel: "high",
    excitementFit: ["neutral", "excited", "very-excited"],
    metVia: ["friends", "in-person", "dating-app", "other"],
  },
  "challah-bake": {
    dateGoals: ["conversation", "romantic", "fun"],
    activityLevel: "medium",
    excitementFit: ["excited", "very-excited"],
    metVia: ["friends", "in-person", "other"],
  },
  "jewish-film": {
    dateGoals: ["conversation", "balanced"],
    activityLevel: "low",
    excitementFit: ["unsure", "neutral", "excited"],
    metVia: ["dating-app", "friends", "in-person", "other"],
  },
  "synagogue-event": {
    dateGoals: ["conversation", "balanced"],
    activityLevel: "low",
    excitementFit: ["nervous", "unsure", "neutral", "excited"],
    metVia: ["shadchan", "friends", "dating-app", "other"],
  },
  "waterfront-sunset": {
    dateGoals: ["romantic", "conversation", "balanced"],
    activityLevel: "low",
    excitementFit: ["neutral", "excited", "very-excited"],
    metVia: ["in-person", "friends", "dating-app", "shadchan", "other"],
  },
  "coffee-first": {
    dateGoals: ["conversation"],
    activityLevel: "low",
    excitementFit: ["nervous", "unsure", "neutral"],
    metVia: ["dating-app", "shadchan", "friends", "other"],
  },
  "bowling-arcade": {
    dateGoals: ["fun", "active"],
    activityLevel: "high",
    excitementFit: ["nervous", "unsure", "neutral", "excited"],
    metVia: ["dating-app", "friends", "in-person", "other"],
  },
  "cooking-class": {
    dateGoals: ["fun", "conversation", "active"],
    activityLevel: "medium",
    excitementFit: ["excited", "very-excited", "neutral"],
    metVia: ["friends", "in-person", "dating-app", "other"],
  },
  "art-gallery-crawl": {
    dateGoals: ["conversation", "balanced"],
    activityLevel: "medium",
    excitementFit: ["unsure", "neutral", "excited"],
    metVia: ["dating-app", "friends", "in-person", "other"],
  },
  "volunteer-together": {
    dateGoals: ["conversation", "active", "balanced"],
    activityLevel: "medium",
    excitementFit: ["neutral", "excited", "very-excited"],
    metVia: ["friends", "in-person", "other"],
  },
  "board-game-cafe": {
    dateGoals: ["fun", "conversation"],
    activityLevel: "low",
    excitementFit: ["nervous", "unsure", "neutral", "excited"],
    metVia: ["dating-app", "shadchan", "friends", "other"],
  },
  "jewish-history-walk": {
    dateGoals: ["conversation", "active", "balanced"],
    activityLevel: "medium",
    excitementFit: ["neutral", "excited", "unsure"],
    metVia: ["friends", "shadchan", "in-person", "other"],
  },
  "pottery-studio": {
    dateGoals: ["fun", "conversation"],
    activityLevel: "medium",
    excitementFit: ["unsure", "neutral", "excited"],
    metVia: ["dating-app", "friends", "in-person", "other"],
  },
  "shabbat-host": {
    dateGoals: ["romantic", "conversation"],
    activityLevel: "low",
    excitementFit: ["excited", "very-excited"],
    metVia: ["shadchan", "friends", "in-person", "other"],
  },
  "botanical-garden": {
    dateGoals: ["conversation", "romantic", "balanced"],
    activityLevel: "low",
    excitementFit: ["nervous", "unsure", "neutral", "excited"],
    metVia: ["dating-app", "shadchan", "friends", "in-person", "other"],
  },
  "comedy-show": {
    dateGoals: ["fun", "conversation"],
    activityLevel: "medium",
    excitementFit: ["neutral", "excited", "very-excited"],
    metVia: ["friends", "in-person", "dating-app", "other"],
  },
  "bagel-brunch": {
    dateGoals: ["conversation", "fun", "balanced"],
    activityLevel: "low",
    excitementFit: ["nervous", "unsure", "neutral", "excited"],
    metVia: ["dating-app", "shadchan", "friends", "in-person", "other"],
  },
  "stargazing": {
    dateGoals: ["romantic", "conversation"],
    activityLevel: "low",
    excitementFit: ["excited", "very-excited", "neutral"],
    metVia: ["in-person", "friends", "other"],
  },
  "double-date-picnic": {
    dateGoals: ["fun", "conversation"],
    activityLevel: "medium",
    excitementFit: ["nervous", "unsure", "neutral"],
    metVia: ["shadchan", "friends", "dating-app", "other"],
  },
  "record-store": {
    dateGoals: ["conversation", "fun", "balanced"],
    activityLevel: "low",
    excitementFit: ["unsure", "neutral", "excited"],
    metVia: ["dating-app", "friends", "in-person", "other"],
  },
};

export const DEFAULT_DATE_CONTEXT: DateContextMeta = {
  dateGoals: ["balanced", "conversation"],
  activityLevel: "medium",
  excitementFit: ["neutral", "excited", "unsure"],
  metVia: ["dating-app", "friends", "in-person", "shadchan", "other"],
};
