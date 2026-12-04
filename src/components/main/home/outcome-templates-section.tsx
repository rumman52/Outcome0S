import { ArrowRight } from "lucide-react";
import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { OUTCOME_TEMPLATES_COPY } from "@/constants/landing.constant";

import type { OutcomeTemplatesSectionProps } from "@/types/landing.type";

export function OutcomeTemplatesSection({
  copy = OUTCOME_TEMPLATES_COPY,
}: OutcomeTemplatesSectionProps) {
  return (
    <section
      id="solutions"
      aria-labelledby="outcome-templates-heading"
      className="w-full bg-secondary py-16 lg:py-20"
    >
      <div className="container flex flex-col gap-8">
        <div className="flex flex-col gap-2.5">
          <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
            {copy.eyebrow}
          </p>
          <h2
            id="outcome-templates-heading"
            className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[3.25rem] lg:leading-[1.12]"
          >
            {copy.title}
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
            {copy.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {copy.templates.map((template) => (
            <Card
              key={template.sequence}
              className="justify-between gap-3 bg-background"
            >
              <CardHeader className="gap-2">
                <span className="text-xs font-bold tracking-wider text-emerald">
                  {template.sequence}
                </span>
                <CardTitle>
                  <h3 className="text-[1.375rem] leading-7 font-semibold text-foreground">
                    {template.title}
                  </h3>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-5">
                  {template.description}
                </CardDescription>
              </CardContent>
              <CardFooter className="border-t-0 bg-transparent pt-1">
                <Link
                  href={template.linkHref}
                  className="inline-flex h-11 items-center gap-2 rounded-lg text-sm font-semibold text-foreground transition-colors hover:text-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <span>{template.linkLabel}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
