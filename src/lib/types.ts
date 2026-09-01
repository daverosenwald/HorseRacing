export type Observance =
  | "modern-orthodox-open"
  | "modern-orthodox"
  | "yu-machmir"
  | "modern-yeshivish"
  | "yeshivish-working"
  | "yeshivish-learning"
  | "chabad"
  | "hasidic";

export type KosherLevel =
  | "kosher"
  | "glatt"
  | "mehadrin"
  | "chalav-yisrael";

export type Personality =
  | "adventurous"
  | "cozy"
  | "intellectual"
  | "foodie"
  | "outdoorsy"
  | "cultural"
  | "spiritual"
  | "playful";

export type Budget = "free" | "low" | "medium" | "high";

export type TimeWindow =
  | "coffee"
  | "evening"
  | "half-day"
  | "full-day";

export type DateNumber =
  | "first"
  | "early"
  | "getting-serious"
  | "special";

export type Setting = "indoor" | "outdoor" | "either";

export type Region =
  | "anywhere"
  | "nyc"
  | "la"
  | "miami"
  | "chicago"
  | "boston"
  | "philadelphia"
  | "dc"
  | "atlanta"
  | "houston"
  | "denver"
  | "sf-bay"
  | "seattle"
  | "other";

/** What you want the date to accomplish. */
export type DateGoal =
  | "conversation"
  | "active"
  | "balanced"
  | "romantic"
  | "fun";

/** How you're feeling heading into the date. */
export type ExcitementLevel =
  | "nervous"
  | "unsure"
  | "neutral"
  | "excited"
  | "very-excited";

/** How you know each other / got set up. */
export type HowMet =
  | "in-person"
  | "dating-app"
  | "shadchan"
  | "friends"
  | "other";

export type ActivityLevel = "low" | "medium" | "high";

export type DatePrefs = {
  region: Region;
  cityDetail: string;
  observance: Observance;
  kosher: KosherLevel;
  personalities: Personality[];
  budget: Budget;
  time: TimeWindow;
  dateNumber: DateNumber;
  setting: Setting;
  publicSetting: boolean;
  shabbatFriendly: boolean;
  dateGoal: DateGoal;
  excitement: ExcitementLevel;
  howMet: HowMet;
  story: string;
};

export type DateIdea = {
  id: string;
  title: string;
  summary: string;
  whyItWorks: string;
  tips: string[];
  regions: Region[];
  observances: Observance[];
  kosher: KosherLevel[];
  personalities: Personality[];
  budgets: Budget[];
  times: TimeWindow[];
  dateNumbers: DateNumber[];
  setting: Setting;
  publicFriendly: boolean;
  shabbatFriendly: boolean;
  durationLabel: string;
  spendLabel: string;
  dateGoals: DateGoal[];
  activityLevel: ActivityLevel;
  excitementFit: ExcitementLevel[];
  metVia: HowMet[];
};

export type ScoredIdea = DateIdea & {
  score: number;
  matchReasons: string[];
};

/** All hashkafos supported by Bashert (Modern Orthodox → Hasidic). */
export const ALL_OBSERVANCES: Observance[] = [
  "modern-orthodox-open",
  "modern-orthodox",
  "yu-machmir",
  "modern-yeshivish",
  "yeshivish-working",
  "yeshivish-learning",
  "chabad",
  "hasidic",
];

/** More open / MO side of the spectrum. */
export const MO_SPECTRUM: Observance[] = [
  "modern-orthodox-open",
  "modern-orthodox",
  "yu-machmir",
];

/** Yeshivish-leaning and to the right. */
export const YESHIVISH_UP: Observance[] = [
  "yu-machmir",
  "modern-yeshivish",
  "yeshivish-working",
  "yeshivish-learning",
  "chabad",
  "hasidic",
];

/** Working / professional frum (not full-time learning only). */
export const WORKING_FRUM: Observance[] = [
  "modern-orthodox-open",
  "modern-orthodox",
  "yu-machmir",
  "modern-yeshivish",
  "yeshivish-working",
  "chabad",
];
