import type { DatePrefs } from "@/lib/types";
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
  TIME_OPTIONS,
} from "@/lib/options";

function label<T extends string>(
  options: { value: T; label: string }[],
  value: T,
): string {
  return options.find((o) => o.value === value)?.label ?? value;
}

export function resolveCityName(prefs: DatePrefs): string {
  if (prefs.cityDetail.trim()) return prefs.cityDetail.trim();
  return label(REGION_OPTIONS, prefs.region);
}

export function buildSearchQueries(
  prefs: DatePrefs,
  story: string,
): string[] {
  const city = resolveCityName(prefs);
  const day = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "America/New_York",
  }).format(new Date());

  const kosher =
    prefs.kosher === "chalav-yisrael" || prefs.kosher === "mehadrin"
      ? "chalav yisrael mehadrin kosher restaurant"
      : prefs.kosher === "glatt"
        ? "glatt kosher restaurant cafe"
        : "kosher restaurant cafe";

  const queries = [
    `${city} date spots ${kosher} ${day} evening events`,
    `${city} bar cafe trivia live music tonight ${day}`,
    `${city} first date restaurant cafe neighborhood`,
  ];

  if (story.toLowerCase().includes("backgammon")) {
    queries.push(`${city} backgammon bar cafe board games`);
  }
  if (prefs.dateGoal === "conversation") {
    queries.push(`${city} quiet cafe wine bar conversation date`);
  }
  if (prefs.dateGoal === "active") {
    queries.push(`${city} fun active date mini golf bowling walk tonight`);
  }
  if (prefs.excitement === "nervous" || prefs.excitement === "unsure") {
    queries.push(`${city} low key casual first date public ${kosher}`);
  }

  return [...new Set(queries)].slice(0, 5);
}

export function buildPrefsSummary(prefs: DatePrefs): string {
  return [
    `City/area: ${resolveCityName(prefs)}`,
    `Hashkafa: ${label(OBSERVANCE_OPTIONS, prefs.observance)}`,
    `Kashrus: ${label(KOSHER_OPTIONS, prefs.kosher)}`,
    `Personalities: ${prefs.personalities.map((p) => label(PERSONALITY_OPTIONS, p)).join(", ")}`,
    `Time: ${label(TIME_OPTIONS, prefs.time)}`,
    `Spend: ${label(BUDGET_OPTIONS, prefs.budget)}`,
    `Date stage: ${label(DATE_NUMBER_OPTIONS, prefs.dateNumber)}`,
    `How met: ${label(HOW_MET_OPTIONS, prefs.howMet)}`,
    `Feeling: ${label(EXCITEMENT_OPTIONS, prefs.excitement)}`,
    `Looking for: ${label(DATE_GOAL_OPTIONS, prefs.dateGoal)}`,
    `Public setting: ${prefs.publicSetting ? "yes" : "no"}`,
    `Shabbat-friendly only: ${prefs.shabbatFriendly ? "yes" : "no"}`,
    `Setting preference: ${prefs.setting}`,
  ].join("\n");
}

export function buildPlanPrompt(
  prefs: DatePrefs,
  story: string,
  research: string,
): string {
  const today = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/New_York",
  }).format(new Date());

  return `You are Bashert, an expert date planner for the Orthodox and frum Jewish community (Modern Orthodox through Yeshivish, Chabad, and Hasidic). Create a hyper-specific, tonight-aware date plan—not generic advice.

TODAY: ${today}

USER PREFERENCES:
${buildPrefsSummary(prefs)}

USER STORY (read carefully—this is the emotional and logistical context):
${story.trim() || "(No extra story provided—still be specific to their city and preferences.)"}

WEB RESEARCH (use real venue names, addresses, and tonight-specific hooks from here when possible):
${research}

RULES:
1. Be SPECIFIC: real venue names, neighborhoods, cross-streets, and what is happening TONIGHT or this week—not "try a game café."
2. If research mentions trivia, happy hour, live music, or events—use them as the "tonightHook" only when they fit the hashkafa (e.g. skip mixed bar scenes for more yeshivish / Hasidic).
3. Address emotional context (e.g. flew in from another state, high stakes, first shidduch date nerves)—recommend plans that relax tension and create natural conversation.
4. Include conversation prompts that are creative and appropriate for frum dating—not interview/shidduch résumé questions.
5. "spaceTips" should help them not over-perform or crowd the other person; respect shomer negiah and public settings when requested.
6. Respect kashrus level and public-setting needs strictly. Prefer places with a clear hechsher.
7. If you cannot verify a specific promotion or event, say so in researchNote and suggest how to confirm (call, check Instagram, etc.).
8. Do NOT invent fake venue names—prefer venues from research; if research is thin, name well-known real places in that city and note verification needed.
9. Primary plan = best fit. Backup = different vibe, same city, also specific.
10. Match the energy to hashkafa: Yeshivish / Hasidic leans quieter, more private-public (hotel lobby, kosher café); MO can be a bit more open.`;
}

export function buildResearchPrompt(
  prefs: DatePrefs,
  story: string,
): string {
  const city = resolveCityName(prefs);
  const hashkafa = label(OBSERVANCE_OPTIONS, prefs.observance);
  return `Research date venues and tonight's happenings in ${city} for an Orthodox / frum couple (${hashkafa}).

User story: ${story.slice(0, 600) || "First shidduch date, wants to connect and have fun."}

Use the searchWeb tool multiple times with different queries to find:
- Specific kosher cafés, restaurants, hotel lobbies, or venues with addresses/neighborhoods
- Events happening tonight that fit a frum date (avoid mixed nightlife when hashkafa is more yeshivish/Hasidic)
- Places with a hechsher matching: ${prefs.kosher}

Search at least 3 different queries before finishing. Summarize the best specific findings.`;
}
