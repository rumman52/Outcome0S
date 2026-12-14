import { Check, Minus } from "lucide-react";

import { PRICING_SECTION_HEADERS } from "@/constants/pricing.constant";
import { PRICING_COMPARISON_MOCK } from "@/mocks/pricing.mock";

import type {
  PlanComparisonProps,
  PricingComparisonCell,
} from "@/types/pricing.type";

function renderCell(value: PricingComparisonCell) {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center">
        <Check className="size-4 text-emerald" aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center">
        <Minus className="size-4 text-muted-foreground" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return (
    <span className="font-medium text-foreground tabular-nums">{value}</span>
  );
}

export function PlanComparison({
  categories = PRICING_COMPARISON_MOCK,
}: PlanComparisonProps) {
  const header = PRICING_SECTION_HEADERS.comparison;

  return (
    <section
      id="comparison"
      aria-labelledby="pricing-comparison-heading"
      className="w-full bg-background py-16 text-foreground lg:py-20"
    >
      <div className="container flex flex-col gap-10">
        <div className="flex max-w-2xl flex-col gap-2.5">
          <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
            {header.eyebrow}
          </p>
          <h2
            id="pricing-comparison-heading"
            className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
          >
            {header.title}
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
            {header.description}
          </p>
        </div>

        {/* Desktop & Tablet Comparison Table */}
        <div className="hidden overflow-x-auto rounded-[0.875rem] border border-border bg-card md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/70">
                <th
                  scope="col"
                  className="w-2/5 px-5 py-4 text-xs font-bold tracking-[0.08em] uppercase text-muted-foreground"
                >
                  Capability
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 text-center font-heading text-sm font-semibold text-foreground"
                >
                  Starter
                </th>
                <th
                  scope="col"
                  className="bg-mint-soft/50 px-5 py-4 text-center font-heading text-sm font-semibold text-emerald"
                >
                  Growth
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 text-center font-heading text-sm font-semibold text-foreground"
                >
                  Agency
                </th>
              </tr>
            </thead>
            {categories.map((category) => (
              <tbody key={category.id} className="divide-y divide-border">
                <tr className="bg-secondary/35">
                  <th
                    colSpan={4}
                    scope="rowgroup"
                    className="px-5 py-2.5 text-[0.6875rem] font-bold tracking-[0.08em] uppercase text-emerald"
                  >
                    {category.title}
                  </th>
                </tr>
                {category.rows.map((row) => (
                  <tr key={row.id} className="hover:bg-secondary/20">
                    <th
                      scope="row"
                      className="px-5 py-3.5 font-normal text-foreground"
                    >
                      <span className="block font-medium">{row.feature}</span>
                      {row.note ? (
                        <span className="block text-xs text-muted-foreground">
                          {row.note}
                        </span>
                      ) : null}
                    </th>
                    <td className="px-5 py-3.5 text-center text-xs">
                      {renderCell(row.starter)}
                    </td>
                    <td className="bg-mint-soft/25 px-5 py-3.5 text-center text-xs">
                      {renderCell(row.growth)}
                    </td>
                    <td className="px-5 py-3.5 text-center text-xs">
                      {renderCell(row.agency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>

        {/* Mobile Stacked Comparison Cards */}
        <div className="flex flex-col gap-6 md:hidden">
          {categories.map((category) => (
            <div
              key={category.id}
              className="overflow-hidden rounded-[0.875rem] border border-border bg-card"
            >
              <div className="border-b border-border bg-secondary/50 px-4 py-3">
                <h3 className="text-[0.6875rem] font-bold tracking-[0.08em] uppercase text-emerald">
                  {category.title}
                </h3>
              </div>
              <ul className="divide-y divide-border">
                {category.rows.map((row) => (
                  <li key={row.id} className="flex flex-col gap-3 p-4">
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {row.feature}
                      </p>
                      {row.note ? (
                        <p className="text-xs text-muted-foreground">
                          {row.note}
                        </p>
                      ) : null}
                    </div>
                    <dl className="grid grid-cols-3 gap-2 rounded-lg bg-secondary/40 p-2.5 text-center text-xs">
                      <div className="flex flex-col items-center gap-1">
                        <dt className="text-[0.625rem] font-semibold uppercase text-muted-foreground">
                          Starter
                        </dt>
                        <dd>{renderCell(row.starter)}</dd>
                      </div>
                      <div className="flex flex-col items-center gap-1 rounded-md bg-mint-soft/50 py-0.5">
                        <dt className="text-[0.625rem] font-semibold uppercase text-emerald">
                          Growth
                        </dt>
                        <dd>{renderCell(row.growth)}</dd>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <dt className="text-[0.625rem] font-semibold uppercase text-muted-foreground">
                          Agency
                        </dt>
                        <dd>{renderCell(row.agency)}</dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
