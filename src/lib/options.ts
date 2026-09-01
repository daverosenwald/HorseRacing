import type {
  Budget,
  DateGoal,
  DateNumber,
  ExcitementLevel,
  HowMet,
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
  {
    value: "modern-orthodox-open",
    label: "Modern Orthodox — open",
    hint: "SS & SK solid; comfortable in Jewish and secular spaces",
  },
  {
    value: "modern-orthodox",
    label: "Modern Orthodox — classic",
    hint: "Halacha + college/career; middle-of-the-road MO",
  },
  {
    value: "yu-machmir",
    label: "YU Machmir",
    hint: "YU-type, more careful on halacha, hashkafa & lifestyle",
  },
  {
    value: "modern-yeshivish",
    label: "Modern Yeshivish",
    hint: "Yeshivish look & feel, a bit more flexible in practice",
  },
  {
    value: "yeshivish-working",
    label: "Yeshivish — working",
    hint: "Torah-focused working; minyan & daily learning matter",
  },
  {
    value: "yeshivish-learning",
    label: "Yeshivish — learning",
    hint: "Full-time learning / kollel / learner-earner track",
  },
  {
    value: "chabad",
    label: "Chabad",
    hint: "Lubavitch hashkafa; warm, outreach-minded, shomer",
  },
  {
    value: "hasidic",
    label: "Hasidic / Chassidish",
    hint: "Chassidish community standards & lifestyle",
  },
];

export const KOSHER_OPTIONS: { value: KosherLevel; label: string; hint: string }[] = [
  { value: "kosher", label: "Kosher", hint: "Reliable hechsher" },
  { value: "glatt", label: "Glatt", hint: "Glatt meat when relevant" },
  { value: "mehadrin", label: "Mehadrin", hint: "Higher standard hechsher" },
  { value: "chalav-yisrael", label: "Chalav Yisrael", hint: "CY dairy + careful kashrus" },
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

export const DATE_GOAL_OPTIONS: {
  value: DateGoal;
  label: string;
  hint: string;
}[] = [
  {
    value: "conversation",
    label: "More conversation",
    hint: "Talk is the main event",
  },
  {
    value: "active",
    label: "More active",
    hint: "Walk, move, do something together",
  },
  {
    value: "balanced",
    label: "Balanced",
    hint: "Mix of talking and doing",
  },
  {
    value: "romantic",
    label: "Romantic",
    hint: "Intentional, warm, a little special",
  },
  {
    value: "fun",
    label: "Light & fun",
    hint: "Playful, low stakes, easy laughs",
  },
];

export const EXCITEMENT_OPTIONS: {
  value: ExcitementLevel;
  label: string;
  hint: string;
}[] = [
  {
    value: "nervous",
    label: "A little nervous",
    hint: "Keep it short, public, and easy",
  },
  {
    value: "unsure",
    label: "Not sure yet",
    hint: "On the fence about the date",
  },
  {
    value: "neutral",
    label: "Neutral",
    hint: "Open to whatever works",
  },
  {
    value: "excited",
    label: "Excited",
    hint: "Looking forward to it",
  },
  {
    value: "very-excited",
    label: "Very excited",
    hint: "Can’t wait—bring the energy",
  },
];

export const HOW_MET_OPTIONS: {
  value: HowMet;
  label: string;
  hint: string;
}[] = [
  {
    value: "dating-app",
    label: "Dating app",
    hint: "Matched online, meeting IRL",
  },
  {
    value: "shadchan",
    label: "Shadchan / matchmaker",
    hint: "Set up through a shidduch system",
  },
  {
    value: "friends",
    label: "Through friends",
    hint: "Introduced by someone you trust",
  },
  {
    value: "in-person",
    label: "Already met in person",
    hint: "Reconnected or knew them before",
  },
  {
    value: "other",
    label: "Other",
    hint: "Work, event, community, etc.",
  },
];
