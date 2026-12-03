import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12 text-foreground">
      <section className="flex max-w-xl flex-col items-start gap-4 rounded-xl border border-border bg-card p-8">
        <p className="font-mono text-xs uppercase tracking-wider text-primary">
          OutcomeOS · Frontend Foundation
        </p>
        <h1 className="text-2xl font-semibold tracking-tight">
          Stop chasing orders. Start growing real profit.
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Preliminary static frontend workspace initialized with vinext, Tailwind CSS v4, and
          shadcn/ui.
        </p>
        <Button type="button">
          Foundation Ready
          <ArrowRight data-icon="inline-end" />
        </Button>
      </section>
    </main>
  );
}
