import { generatePersonalDatePlan, isAiConfigured } from "@/lib/ai/generate-plan";
import type { DatePrefs } from "@/lib/types";
import { z } from "zod";

const RequestSchema = z.object({
  prefs: z.custom<DatePrefs>(),
  story: z.string().max(4000),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = RequestSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: "Invalid request", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  if (!isAiConfigured()) {
    return Response.json(
      {
        error:
          "AI planner is not configured. Set AI_GATEWAY_API_KEY or run vercel env pull for VERCEL_OIDC_TOKEN.",
        configured: false,
      },
      { status: 503 },
    );
  }

  try {
    const { plan, research } = await generatePersonalDatePlan(
      parsed.data.prefs,
      parsed.data.story,
    );
    return Response.json({ plan, research, configured: true });
  } catch (err) {
    console.error("[api/plan]", err);
    return Response.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to generate date plan",
        configured: true,
      },
      { status: 500 },
    );
  }
}

export async function GET() {
  return Response.json({ configured: isAiConfigured() });
}
