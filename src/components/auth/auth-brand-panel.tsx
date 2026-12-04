import { CheckCircle2, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

import { BrandLogo } from "@/components/shared/common/brand-logo";

const PANEL_PILLARS: readonly {
  id: string;
  label: string;
  icon: "verified" | "couriers" | "copilot";
}[] = [
  {
    id: "verified",
    label: "BDT-native profit verification",
    icon: "verified",
  },
  {
    id: "couriers",
    label: "Steadfast, Pathao & RedX synced",
    icon: "couriers",
  },
  {
    id: "copilot",
    label: "AI copilots with human approval",
    icon: "copilot",
  },
];

function PillarIcon({ icon }: { icon: "verified" | "couriers" | "copilot" }) {
  if (icon === "verified") {
    return <CheckCircle2 className="size-3.5" aria-hidden="true" />;
  }
  if (icon === "couriers") {
    return <ShieldCheck className="size-3.5" aria-hidden="true" />;
  }
  return <Sparkles className="size-3.5" aria-hidden="true" />;
}

export function AuthBrandPanel() {
  return (
    <aside
      aria-label="OutcomeOS platform overview"
      className="relative hidden overflow-hidden border-r border-pine bg-forest text-light lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:justify-between lg:p-10 xl:p-14"
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--pine)_28%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--pine)_28%,transparent)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] opacity-60"
      />

      <div className="relative z-10 flex items-center justify-between gap-4">
        <BrandLogo tone="dark" />
      </div>

      <div className="relative z-10 my-auto flex max-w-[33rem] flex-col gap-5 py-8">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-pine bg-forest-surface/90 px-3 py-1.5 text-xs font-medium text-light">
          <span className="inline-flex size-5 items-center justify-center rounded-full bg-green/20 text-mint">
            <TrendingUp className="size-3" aria-hidden="true" />
          </span>
          <span>Your Outcome Verification Partner</span>
        </div>

        <h2 className="font-heading text-[2.35rem] leading-[1.08] font-semibold tracking-[-0.035em] text-light xl:text-[2.85rem]">
          From ad click to verified profit, in one operating system.
        </h2>

        <p className="max-w-[28rem] text-sm leading-relaxed text-sage-border sm:text-base">
          Connect Meta Ads, COD couriers, and BDT settlements — so every growth
          decision is backed by verified outcomes.
        </p>
      </div>

      <div className="relative z-10 border-t border-pine pt-6">
        <ul className="grid grid-cols-3 gap-5">
          {PANEL_PILLARS.map((pillar) => (
            <li key={pillar.id} className="flex flex-col gap-2.5">
              <span className="inline-flex size-7 items-center justify-center rounded-lg bg-forest-elevated text-mint">
                <PillarIcon icon={pillar.icon} />
              </span>
              <span className="text-xs leading-snug font-medium text-sage-border">
                {pillar.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
