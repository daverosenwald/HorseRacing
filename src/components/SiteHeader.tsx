import Link from "next/link";

export function SiteHeader({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link
          href="/"
          className={`font-display text-2xl tracking-tight ${dark ? "text-sand-bright" : "text-ink"}`}
        >
          Bashert
        </Link>
        <nav className="flex items-center gap-5 text-sm font-medium">
          <Link
            href="/#how"
            className={dark ? "text-sand/80 hover:text-sand-bright" : "text-ink/70 hover:text-ink"}
          >
            How it works
          </Link>
          <Link
            href="/plan"
            className={`rounded-full px-4 py-2 transition ${
              dark
                ? "bg-honey text-ink hover:bg-honey-soft"
                : "bg-ink text-sand-bright hover:bg-ink-soft"
            }`}
          >
            Plan a date
          </Link>
        </nav>
      </div>
    </header>
  );
}
