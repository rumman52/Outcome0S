import { ArrowRight, KeyRound, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { SECURITY_SECTION_HEADERS } from "@/constants/security.constant";
import {
  EVIDENCE_FLOW_STAGES,
  PROVIDER_SCOPE_CARDS,
} from "@/mocks/security.mock";

export function EvidenceFlow() {
  const header = SECURITY_SECTION_HEADERS.evidenceFlow;

  return (
    <section
      id="evidence"
      aria-labelledby="evidence-flow-heading"
      className="w-full bg-forest py-16 text-light lg:py-20"
    >
      <div className="container flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="flex max-w-2xl flex-col gap-2.5">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-mint">
              {header.eyebrow}
            </p>
            <h2
              id="evidence-flow-heading"
              className="font-heading text-3xl font-semibold tracking-[-0.03em] text-light sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
            >
              {header.title}
            </h2>
            <p className="text-base leading-relaxed text-sage-border sm:text-[1.0625rem]">
              {header.description}
            </p>
          </div>
          <Badge variant="elevated">Auditability & Scoped OAuth</Badge>
        </div>

        <figure
          aria-label="Evidence integrity and auditability pipeline diagram"
          className="rounded-[1.1875rem] border border-pine bg-forest-surface p-5 sm:p-6"
        >
          <figcaption className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-pine pb-3">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-mint">
              <ShieldCheck className="size-4" aria-hidden="true" />
              Evidence Integrity & Audit Trail Flow
            </span>
            <span className="font-mono text-xs text-sage-border">
              Append-only record · Linked source proof
            </span>
          </figcaption>

          <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {EVIDENCE_FLOW_STAGES.map((stage, index) => (
              <li
                key={stage.id}
                className="relative flex flex-col justify-between gap-3 rounded-xl border border-pine bg-forest p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-6 items-center rounded-md bg-forest-elevated px-2 font-mono text-xs font-bold text-mint tabular-nums">
                    STEP {stage.step}
                  </span>
                  {index < EVIDENCE_FLOW_STAGES.length - 1 ? (
                    <ArrowRight
                      className="hidden size-4 text-mint/70 lg:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="text-base font-semibold text-light">
                    {stage.title}
                  </h3>
                  <p className="text-xs font-medium text-mint">
                    {stage.subtitle}
                  </p>
                </div>

                <div className="flex flex-col gap-1 border-t border-pine pt-3 text-xs">
                  <p className="font-mono text-light/90">{stage.artifact}</p>
                  <p className="leading-5 text-sage-border">
                    {stage.controlNote}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </figure>

        <div id="providers" className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-heading text-xl font-semibold text-light sm:text-2xl">
              Secure Provider Authorization (Least-Privilege Scopes)
            </h3>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sage-border">
              <KeyRound className="size-3.5 text-mint" aria-hidden="true" />
              Read-only by default · Revocable anytime
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {PROVIDER_SCOPE_CARDS.map((card) => (
              <article
                key={card.id}
                className="flex flex-col justify-between gap-4 rounded-[0.875rem] border border-pine bg-forest-surface p-5"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[0.6875rem] font-bold tracking-[0.08em] uppercase text-mint">
                      {card.category}
                    </span>
                    <Badge variant="elevated">{card.statusLabel}</Badge>
                  </div>
                  <h4 className="text-lg font-semibold text-light">
                    {card.provider}
                  </h4>
                </div>

                <div className="flex flex-col gap-3 border-t border-pine pt-3 text-xs leading-5">
                  <div>
                    <p className="font-semibold text-mint">Requested scope</p>
                    <p className="text-sage-border">{card.requestedScope}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-light">
                      Explicitly excluded
                    </p>
                    <p className="text-sage-border">{card.excludedScope}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
