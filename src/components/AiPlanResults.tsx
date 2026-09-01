import type { PersonalDatePlan, VenuePlan } from "@/lib/ai/plan-schema";

function VenueCard({
  plan,
  label,
}: {
  plan: VenuePlan;
  label: string;
}) {
  return (
    <article className="rounded-2xl border border-ink/10 bg-sand-bright p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-honey">
        {label}
      </p>
      <h3 className="mt-2 font-display text-xl text-ink sm:text-2xl">
        {plan.title}
      </h3>
      <p className="mt-1 text-sm font-semibold text-ink/85">
        {plan.venueName}
        {plan.neighborhood ? ` · ${plan.neighborhood}` : ""}
      </p>
      {plan.address && (
        <p className="mt-1 text-sm text-ink/60">{plan.address}</p>
      )}
      <p className="mt-3 rounded-xl bg-honey/15 px-4 py-3 text-sm font-medium text-ink">
        Tonight: {plan.tonightHook}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-ink/75">
        {plan.whyThisWorks}
      </p>
      <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-wide text-olive-deep">
        <span>{plan.timing}</span>
        <span>·</span>
        <span>{plan.estimatedSpend}</span>
      </div>
      {plan.kosherNote && (
        <p className="mt-2 text-xs text-ink/55">{plan.kosherNote}</p>
      )}
    </article>
  );
}

export function AiPlanResults({ plan }: { plan: PersonalDatePlan }) {
  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-honey/30 bg-gradient-to-br from-honey/10 to-olive/10 p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-olive-deep">
          AI plan for tonight
        </p>
        <h2 className="mt-2 font-display text-2xl text-ink sm:text-3xl">
          {plan.headline}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink/75">
          {plan.moodNote}
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        <VenueCard plan={plan.primaryPlan} label="Primary pick" />
        <VenueCard plan={plan.backupPlan} label="Backup option" />
      </div>

      <section className="rounded-2xl border border-ink/10 bg-sand-bright p-5 sm:p-6">
        <h3 className="font-display text-lg text-ink">Evening flow</h3>
        <ol className="mt-3 space-y-2">
          {plan.eveningTimeline.map((beat) => (
            <li key={`${beat.time}-${beat.beat}`} className="flex gap-3 text-sm">
              <span className="w-16 shrink-0 font-semibold text-olive-deep">
                {beat.time}
              </span>
              <span className="text-ink/75">{beat.beat}</span>
            </li>
          ))}
        </ol>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-ink/10 bg-sand-bright p-5">
          <h3 className="font-display text-lg text-ink">Conversation prompts</h3>
          <ul className="mt-3 space-y-2 text-sm text-ink/75">
            {plan.conversationPrompts.map((p) => (
              <li key={p}>· {p}</li>
            ))}
          </ul>
        </section>
        <section className="rounded-2xl border border-ink/10 bg-sand-bright p-5">
          <h3 className="font-display text-lg text-ink">Give them space</h3>
          <ul className="mt-3 space-y-2 text-sm text-ink/75">
            {plan.spaceTips.map((t) => (
              <li key={t}>· {t}</li>
            ))}
          </ul>
        </section>
      </div>

      {plan.whatToAvoid.length > 0 && (
        <section className="rounded-xl border border-ink/10 bg-ink/5 px-4 py-3 text-sm text-ink/65">
          <span className="font-semibold text-ink">Skip tonight: </span>
          {plan.whatToAvoid.join(" · ")}
        </section>
      )}

      <p className="text-xs text-ink/50">{plan.researchNote}</p>
    </div>
  );
}
