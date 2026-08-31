export type Observance =
  | "secular"
  | "traditional"
  | "conservative"
  | "modern-orthodox"
  | "orthodox"
  | "chabad";

export type KosherLevel =
  | "flexible"
  | "kosher-style"
  | "kosher"
  | "glatt";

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

export type DatePrefs = {
  region: Region;
  observance: Observance;
  kosher: KosherLevel;
  personalities: Personality[];
  budget: Budget;
  time: TimeWindow;
  dateNumber: DateNumber;
  setting: Setting;
  publicSetting: boolean;
  shabbatFriendly: boolean;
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
};

export type ScoredIdea = DateIdea & {
  score: number;
  matchReasons: string[];
};
