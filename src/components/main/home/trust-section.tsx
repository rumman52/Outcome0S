import { ArrowRight } from "lucide-react";
import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TRUST_SECTION_COPY } from "@/constants/landing.constant";

import type { TrustSectionProps } from "@/types/landing.type";

export function TrustSection({ copy = TRUST_SECTION_COPY }: TrustSectionProps) {
  return (
    <section
      id="security"
      aria-labelledby="trust-heading"
      className="w-full border-b border-border bg-card py-16 lg:py-20"
    >
      <div className="container flex flex-col gap-8">
        <div className="flex flex-col gap-2.5">
          <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
            {copy.eyebrow}
          </p>
          <h2
            id="trust-heading"
            className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[3.25rem] lg:leading-[1.12]"
          >
            {copy.title}
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
            {copy.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {copy.cards.map((card) => (
            <Card key={card.id} className="gap-2 bg-card">
              <CardHeader>
                <CardTitle>
                  <h3 className="text-xl font-semibold leading-snug text-foreground">
                    {card.title}
                  </h3>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-5">
                  {card.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div>
          <Link
            href={copy.linkHref}
            className="inline-flex h-11 items-center gap-2 rounded-lg text-sm font-semibold text-foreground transition-colors hover:text-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <span>{copy.linkLabel}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

