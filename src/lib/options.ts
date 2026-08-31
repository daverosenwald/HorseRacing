import type {
  Budget,
  DateNumber,
  KosherLevel,
  Observance,
  Personality,
  Region,
  Setting,
  TimeWindow,
} from "./types";

export const REGION_OPTIONS: { value: Region; label: string }[] = [
  { value: "anywhere", label: "Anywhere in the U.S." },
  { value: "nyc", label: "New York" },
  { value: "la", label: "Los Angeles" },
  { value: "miami", label: "Miami" },
  { value: "chicago", label: "Chicago" },
  { value: "boston", label: "Boston" },
  { value: "philadelphia", label: "Philadelphia" },
  { value: "dc", label: "Washington, D.C." },
  { value: "atlanta", label: "Atlanta" },
  { value: "houston", label: "Houston" },
  { value: "denver", label: "Denver" },
  { value: "sf-bay", label: "SF Bay Area" },
  { value: "seattle", label: "Seattle" },
  { value: "other", label: "Other city" },
];

export const OBSERVANCE_OPTIONS: {
  value: Observance;
  label: string;
  hint: string;
}[] = [
  { value: "secular", label: "Secular / cultural", hint: "Jewish identity, flexible practice" },
  { value: "traditional", label: "Traditional", hint: "Holidays matter; mixed practice" },
  { value: "conservative", label: "Conservative", hint: "Egalitarian shul, kosher-aware" },
  { value: "modern-orthodox", label: "Modern Orthodox", hint: "Halacha + contemporary life" },
  { value: "orthodox", label: "Orthodox", hint: "Shomer Shabbat / shomer negiah aware" },
  { value: "chabad", label: "Chabad / Hasidic-leaning", hint: "Warm observance, community-centered" },
];

export const KOSHER_OPTIONS: { value: KosherLevel; label: string }[] = [
  { value: "flexible", label: "Flexible" },
  { value: "kosher-style", label: "Kosher-style" },
  { value: "kosher", label: "Kosher" },
  { value: "glatt", label: "Glatt / strict" },
];

export const PERSONALITY_OPTIONS: { value: Personality; label: string }[] = [
  { value: "adventurous", label: "Adventurous" },
  { value: "cozy", label: "Cozy" },
  { value: "intellectual", label: "Intellectual" },
  { value: "foodie", label: "Foodie" },
  { value: "outdoorsy", label: "Outdoorsy" },
  { value: "cultural", label: "Cultural" },
  { value: "spiritual", label: "Spiritual" },
  { value: "playful", label: "Playful" },
];

export const BUDGET_OPTIONS: { value: Budget; label: string; hint: string }[] = [
  { value: "free", label: "Free", hint: "$0" },
  { value: "low", label: "Light", hint: "Under ~$40" },
  { value: "medium", label: "Comfortable", hint: "~$40–100" },
  { value: "high", label: "Treat yourselves", hint: "$100+" },
];

export const TIME_OPTIONS: { value: TimeWindow; label: string; hint: string }[] = [
  { value: "coffee", label: "Coffee window", hint: "45–90 min" },
  { value: "evening", label: "Evening", hint: "2–3 hours" },
  { value: "half-day", label: "Half day", hint: "Afternoon stretch" },
  { value: "full-day", label: "Full day", hint: "Make a day of it" },
];

export const DATE_NUMBER_OPTIONS: {
  value: DateNumber;
  label: string;
  hint: string;
}[] = [
  { value: "first", label: "First date", hint: "Keep it light & public" },
  { value: "early", label: "Early dating", hint: "Dates 2–4" },
  { value: "getting-serious", label: "Getting serious", hint: "Deeper vibe" },
  { value: "special", label: "Special occasion", hint: "Anniversary-ish" },
];

export const SETTING_OPTIONS: { value: Setting; label: string }[] = [
  { value: "either", label: "Either" },
  { value: "indoor", label: "Indoor" },
  { value: "outdoor", label: "Outdoor" },
];
