import { Badge } from "@/components/ui/badge";
import { PRICING_SECTION_HEADERS } from "@/constants/pricing.constant";
import { PRICING_USAGE_CONCEPTS_MOCK } from "@/mocks/pricing.mock";

export function UsageMetering() {
  const header = PRICING_SECTION_HEADERS.usage;

  return (
    <section
      id="usage"
      aria-labelledby="pricing-usage-heading"
      className="w-full bg-forest py-16 text-light lg:py-20"
    >
      <div className="container flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="flex max-w-2xl flex-col gap-2.5">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-mint">
              {header.eyebrow}
            </p>
            <h2
              id="pricing-usage-heading"
              className="font-heading text-3xl font-semibold tracking-[-0.03em] text-light sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
            >
              {header.title}
            </h2>
            <p className="text-base leading-relaxed text-sage-border sm:text-[1.0625rem]">
              {header.description}
            </p>
          </div>
          <Badge variant="elevated">Workspace & AI Metering</Badge>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PRICING_USAGE_CONCEPTS_MOCK.map((concept) => (
            <article
              key={concept.id}
              className="flex flex-col justify-between gap-4 rounded-[0.875rem] border border-pine bg-forest-surface p-5"
            >
              <div className="flex flex-col gap-2.5">
                <span className="text-[0.6875rem] font-bold tracking-[0.08em] uppercase text-mint">
                  {concept.eyebrow}
                </span>
                <h3 className="font-heading text-lg font-semibold text-light">
                  {concept.title}
                </h3>
                <p className="inline-flex w-fit rounded-md border border-pine bg-forest px-2.5 py-1 font-mono text-xs font-semibold text-mint tabular-nums">
                  {concept.metricExample}
                </p>
                <p className="text-sm leading-6 text-sage-border">
                  {concept.description}
                </p>
              </div>

              <p className="border-t border-pine pt-3 text-xs font-medium text-light/90">
                {concept.policyNote}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
