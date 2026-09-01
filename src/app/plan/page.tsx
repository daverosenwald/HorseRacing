import { SiteHeader } from "@/components/SiteHeader";
import { PlannerWizard } from "@/components/PlannerWizard";

export default function PlanPage() {
  return (
    <div className="relative flex min-h-[100svh] flex-1 flex-col bg-sand">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-mist/25 to-transparent"
        aria-hidden
      />
      <SiteHeader tone="light" />
      <main className="relative mx-auto w-full flex-1 px-5 pb-16 pt-28 sm:px-8 sm:pb-24">
        <PlannerWizard />
      </main>
    </div>
  );
}
