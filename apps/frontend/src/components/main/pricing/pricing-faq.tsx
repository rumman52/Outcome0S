"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { PRICING_SECTION_HEADERS } from "@/constants/pricing.constant";
import { cn } from "@/lib/utils";
import { PRICING_FAQ_MOCK } from "@/mocks/pricing-faq.mock";

import type { PricingFaqProps } from "@/types/pricing.type";

export function PricingFaq({ items = PRICING_FAQ_MOCK }: PricingFaqProps) {
  const header = PRICING_SECTION_HEADERS.faq;
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  function handleToggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="faq"
      aria-labelledby="pricing-faq-heading"
      className="w-full border-y border-border bg-card py-16 text-foreground lg:py-20"
    >
      <div className="container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-2.5 lg:col-span-5">
          <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
            {header.eyebrow}
          </p>
          <h2
            id="pricing-faq-heading"
            className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
          >
            {header.title}
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            {header.description}
          </p>
        </div>

        <div className="divide-y divide-border rounded-[0.875rem] border border-border bg-background lg:col-span-7">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div key={item.id} className="px-5 py-4">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-1 text-left font-heading text-base font-semibold text-foreground transition-colors hover:text-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                        isOpen && "rotate-180 text-emerald",
                      )}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  hidden={!isOpen}
                  className="pt-2.5 pr-6 text-sm leading-6 text-muted-foreground"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
