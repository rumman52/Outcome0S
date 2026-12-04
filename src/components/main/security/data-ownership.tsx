import { Check, DatabaseZap, EyeOff } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SECURITY_SECTION_HEADERS } from "@/constants/security.constant";
import { OWNERSHIP_PRIVACY_CARDS } from "@/mocks/security.mock";

export function DataOwnership() {
  const header = SECURITY_SECTION_HEADERS.ownershipPrivacy;

  return (
    <section
      id="ownership"
      aria-labelledby="ownership-privacy-heading"
      className="w-full border-y border-border bg-card py-16 lg:py-20"
    >
      <div className="container flex flex-col gap-10">
        <div className="flex max-w-2xl flex-col gap-2.5">
          <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
            {header.eyebrow}
          </p>
          <h2
            id="ownership-privacy-heading"
            className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
          >
            {header.title}
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
            {header.description}
          </p>
        </div>

        <div id="privacy" className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {OWNERSHIP_PRIVACY_CARDS.map((pillar) => {
            const Icon = pillar.category === "ownership" ? DatabaseZap : EyeOff;

            return (
              <Card key={pillar.id} className="gap-4 bg-background">
                <CardHeader className="gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex size-9 items-center justify-center rounded-lg bg-mint-soft text-emerald">
                      <Icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <Badge
                      variant={
                        pillar.tone === "prototype" ? "verified" : "neutral"
                      }
                      className="h-auto min-h-6.5 max-w-full whitespace-normal text-left"
                    >
                      {pillar.statusLabel}
                    </Badge>
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-[0.6875rem] font-bold tracking-[0.08em] uppercase text-emerald">
                      {pillar.eyebrow}
                    </p>
                    <CardTitle>
                      <h3 className="text-xl font-semibold leading-snug text-foreground">
                        {pillar.title}
                      </h3>
                    </CardTitle>
                  </div>
                </CardHeader>

                <CardContent className="flex flex-col gap-4">
                  <CardDescription className="text-sm leading-6">
                    {pillar.description}
                  </CardDescription>

                  <ul className="flex flex-col gap-2.5 border-t border-border pt-4">
                    {pillar.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-5 text-foreground"
                      >
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-emerald"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
