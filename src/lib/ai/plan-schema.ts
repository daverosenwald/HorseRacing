import { z } from "zod";

export const VenuePlanSchema = z.object({
  title: z.string().describe("Short name for this plan option"),
  venueName: z.string().describe("Real venue or business name"),
  address: z.string().describe("Street address or cross-streets when known"),
  neighborhood: z.string().describe("Neighborhood or area"),
  tonightHook: z
    .string()
    .describe(
      "What makes tonight specific—happy hour, trivia, live music, event, etc.",
    ),
  whyThisWorks: z
    .string()
    .describe("Why this fits their story, tension level, and goals"),
  timing: z.string().describe("Suggested arrive/stay/leave pacing"),
  estimatedSpend: z.string(),
  kosherNote: z
    .string()
    .optional()
    .describe("Kosher relevance or workaround if applicable"),
});

export const PersonalDatePlanSchema = z.object({
  headline: z
    .string()
    .describe("One-line summary that acknowledges their situation"),
  moodNote: z
    .string()
    .describe(
      "How to ease tension and set tone given their emotional context",
    ),
  primaryPlan: VenuePlanSchema,
  backupPlan: VenuePlanSchema,
  conversationPrompts: z
    .array(z.string())
    .min(3)
    .max(6)
    .describe("Creative, low-pressure prompts that spark real conversation"),
  spaceTips: z
    .array(z.string())
    .min(2)
    .max(4)
    .describe("How to give them room and avoid over-performing"),
  eveningTimeline: z.array(
    z.object({
      time: z.string(),
      beat: z.string(),
    }),
  ),
  whatToAvoid: z.array(z.string()).min(1).max(3),
  researchNote: z
    .string()
    .describe(
      "Brief note on what was researched; flag if user should verify hours/events",
    ),
});

export type PersonalDatePlan = z.infer<typeof PersonalDatePlanSchema>;
export type VenuePlan = z.infer<typeof VenuePlanSchema>;
