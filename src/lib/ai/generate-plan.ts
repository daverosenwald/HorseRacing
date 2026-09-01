import { generateText, isStepCount, Output, tool } from "ai";
import { z } from "zod";
import {
  buildPlanPrompt,
  buildResearchPrompt,
  buildSearchQueries,
} from "./prompts";
import { PersonalDatePlanSchema, type PersonalDatePlan } from "./plan-schema";
import {
  formatSearchResults,
  searchWeb,
  type SearchResult,
} from "./web-search";
import type { DatePrefs } from "@/lib/types";

/** Cheap default: Gemini 2.5 Flash via AI Gateway (~$0.30/M in, $2.50/M out). Override with BASHERT_AI_MODEL. */
const DEFAULT_MODEL = "google/gemini-2.5-flash";

function getModel() {
  return process.env.BASHERT_AI_MODEL?.trim() || DEFAULT_MODEL;
}

export class AiPlannerNotConfiguredError extends Error {
  constructor() {
    super(
      "AI planner requires AI_GATEWAY_API_KEY or VERCEL_OIDC_TOKEN. Add a key or run vercel env pull.",
    );
    this.name = "AiPlannerNotConfiguredError";
  }
}

function assertAiConfigured() {
  if (
    !process.env.AI_GATEWAY_API_KEY &&
    !process.env.VERCEL_OIDC_TOKEN
  ) {
    throw new AiPlannerNotConfiguredError();
  }
}

export async function generatePersonalDatePlan(
  prefs: DatePrefs,
  story: string,
): Promise<{ plan: PersonalDatePlan; research: SearchResult[] }> {
  assertAiConfigured();

  const collected: SearchResult[] = [];
  const seen = new Set<string>();

  const addResults = (results: SearchResult[]) => {
    for (const r of results) {
      const key = r.url || r.title;
      if (!seen.has(key)) {
        seen.add(key);
        collected.push(r);
      }
    }
  };

  // Phase 1: agent searches the web for real venues and tonight's events
  await generateText({
    model: getModel(),
    tools: {
      searchWeb: tool({
        description:
          "Search the web for real venues, addresses, and events happening tonight in the user's city.",
        inputSchema: z.object({
          query: z
            .string()
            .describe(
              "Specific search query, e.g. 'Philadelphia Rittenhouse bar trivia Tuesday'",
            ),
        }),
        execute: async ({ query }) => {
          const results = await searchWeb(query, 6);
          addResults(results);
          return formatSearchResults(results);
        },
      }),
    },
    stopWhen: isStepCount(8),
    prompt: buildResearchPrompt(prefs, story),
  });

  // Seed with deterministic queries if agent didn't search enough
  if (collected.length < 4) {
    for (const query of buildSearchQueries(prefs, story)) {
      addResults(await searchWeb(query, 5));
    }
  }

  const researchBlock = formatSearchResults(collected.slice(0, 20));

  // Phase 2: structured plan from research + story
  const { output } = await generateText({
    model: getModel(),
    output: Output.object({ schema: PersonalDatePlanSchema }),
    prompt: buildPlanPrompt(prefs, story, researchBlock),
  });

  if (!output) {
    throw new Error("AI failed to generate a date plan.");
  }

  return { plan: output, research: collected };
}

export function isAiConfigured(): boolean {
  return Boolean(process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN);
}
