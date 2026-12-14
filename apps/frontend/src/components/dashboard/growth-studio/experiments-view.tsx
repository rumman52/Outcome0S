import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ExperimentsView() {
  const [hypothesis, setHypothesis] = useState(
    "Comfort-led creative will attract more first-time buyers than discount-led creative.",
  );
  const [budget, setBudget] = useState("৳10,000");
  const [duration, setDuration] = useState("14 days");
  const [saved, setSaved] = useState(false);
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_0.75fr]">
      <section className="rounded-xl border bg-card p-5 sm:p-6">
        <p className="text-sm text-emerald">Experiment design</p>
        <h2 className="mt-2 text-xl font-semibold">
          Turn a question into a learning plan
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Define the change and the evidence you would need before running a
          test.
        </p>
        <label className="mt-6 flex flex-col gap-2 text-sm font-medium">
          Hypothesis
          <Textarea
            value={hypothesis}
            onChange={(event) => {
              setHypothesis(event.target.value);
              setSaved(false);
            }}
          />
        </label>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm font-medium">
            Test budget
            <Input
              value={budget}
              onChange={(event) => {
                setBudget(event.target.value);
                setSaved(false);
              }}
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium">
            Planned duration
            <Input
              value={duration}
              onChange={(event) => {
                setDuration(event.target.value);
                setSaved(false);
              }}
            />
          </label>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-muted p-4">
            <h3 className="text-sm font-semibold">Baseline</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Discount-led message; baseline performance has not been measured.
            </p>
          </div>
          <div className="rounded-lg bg-muted p-4">
            <h3 className="text-sm font-semibold">Proposed change</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Compare a comfort-led message with the existing offer angle.
            </p>
          </div>
        </div>
        <Button className="mt-5" onClick={() => setSaved(true)}>
          Save experiment draft
        </Button>
        {saved && (
          <p role="status" className="mt-3 text-sm text-emerald">
            Draft saved for this session. The experiment has not started.
          </p>
        )}
      </section>
      <aside className="flex flex-col gap-4">
        <section className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Success criteria</h3>
            <span className="rounded-full bg-secondary px-2 py-1 text-xs">
              Draft
            </span>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Compare cost per verified first purchase and contribution profit
            after enough evidence is available.
          </p>
        </section>
        <section className="rounded-xl border bg-secondary/40 p-5">
          <h3 className="font-semibold">Results & learning history</h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            No results yet. This is a fictional plan; no test has run and no
            performance has been recorded.
          </p>
        </section>
      </aside>
    </div>
  );
}
