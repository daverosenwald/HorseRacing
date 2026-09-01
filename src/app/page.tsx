import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="hero-sky relative min-h-[100svh] overflow-hidden text-sand-bright">
        <div className="grain absolute inset-0 opacity-40" aria-hidden />
        <SiteHeader tone="dark" />

        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-20 lg:justify-center lg:pb-24">
          <div className="max-w-2xl">
            <p className="animate-rise font-display text-5xl leading-none tracking-tight text-honey sm:text-7xl md:text-8xl">
              Bashert
            </p>
            <h1 className="animate-rise-delay-1 mt-6 max-w-xl font-display text-3xl font-medium leading-tight text-sand-bright sm:text-4xl md:text-[2.75rem]">
              Date ideas shaped by who you are—and where you hold.
            </h1>
            <p className="animate-rise-delay-2 mt-5 max-w-md text-base leading-relaxed text-sand/80 sm:text-lg">
              From first coffees to Shabbat walks, plan nights that fit hashkafa,
              personality, time, and spend—for the Orthodox and frum community
              across America.
            </p>
            <div className="animate-rise-delay-3 mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/plan"
                className="rounded-full bg-honey px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-honey-soft"
              >
                Find your next date
              </Link>
              <Link
                href="/#how"
                className="text-sm font-medium text-sand/75 underline-offset-4 hover:text-sand-bright hover:underline"
              >
                See how matching works
              </Link>
            </div>
          </div>

          <div
            className="animate-drift pointer-events-none absolute right-[-8%] top-[18%] hidden h-72 w-72 rounded-full border border-honey/20 md:block lg:right-[4%] lg:h-96 lg:w-96"
            aria-hidden
          />
          <div
            className="animate-drift pointer-events-none absolute right-[6%] top-[28%] hidden h-40 w-40 rounded-full bg-honey/10 blur-2xl md:block"
            aria-hidden
            style={{ animationDelay: "1.5s" }}
          />
        </div>
      </section>

      <section id="how" className="bg-sand px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-olive-deep">
            How it works
          </p>
          <h2 className="mt-3 max-w-xl font-display text-3xl text-ink sm:text-4xl">
            Tell us the shape of the evening. We match the night.
          </h2>
            <p className="mt-4 max-w-lg text-ink/70">
              Bashert weighs the details that actually matter for Jewish dating—not
              just “fun ideas,” but ideas that fit practice, pace, and chemistry.
              Share your story and get AI plans with real venues, tonight’s events,
              and conversation prompts.
            </p>

          <ol className="mt-14 grid gap-10 sm:grid-cols-3">
            {[
              {
                n: "01",
                title: "Set your context",
                body: "City, religious level, kosher needs, and whether the date should stay public or Shabbat-friendly.",
              },
              {
                n: "02",
                title: "Dial in the vibe",
                body: "Personality, budget, time window, and which date number you’re on—first coffee or something bigger.",
              },
              {
                n: "03",
                title: "Get a plan for tonight",
                body: "AI researches your city for real venues and events, then mixes in conversation prompts and mood tips—not generic “game night” ideas.",
              },
            ].map((step) => (
              <li key={step.n}>
                <span className="font-display text-4xl text-honey">{step.n}</span>
                <h3 className="mt-3 font-display text-xl text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16">
            <Link
              href="/plan"
              className="inline-flex rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-sand-bright transition hover:bg-ink-soft"
            >
              Start planning
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-sand-bright sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="max-w-2xl font-display text-3xl sm:text-4xl">
            Built for frum dating—from Modern Orthodox to Hasidic.
          </h2>
          <p className="mt-4 max-w-xl text-sand/70">
            Hashkafa filters that actually match how people talk in the community:
            YU Machmir, Modern Yeshivish, working vs learning, Chabad, and more—
            plus kashrus, public settings, and Shabbat.
          </p>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-mist">
            {[
              "Hashkafa",
              "Working vs learning",
              "Kashrus",
              "Personality",
              "Time window",
              "Spend",
              "Date number",
              "City / neighborhood",
              "How you met",
              "Date excitement",
              "Conversation vs. active",
              "Public setting",
              "Shabbat-friendly",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-honey" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="border-t border-ink/10 bg-sand-bright px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-lg text-ink">Bashert</p>
          <p className="text-sm text-ink/55">
            Date planning for the Orthodox / frum community across America.
          </p>
        </div>
      </footer>
    </div>
  );
}
