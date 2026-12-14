import type {
  PlatformDetailsCopy,
  PlatformHeroCopy,
} from "@/types/platform.type";

export const PLATFORM_HERO_COPY: PlatformHeroCopy = {
  eyebrow: "PLATFORM",
  headline: "Know which results count.",
  description:
    "Capture business events, attach supporting evidence, and apply agreed rules. Give every verified outcome a record your team can inspect.",
  ctaLabel: "See how it works",
  ctaHref: "/how-it-works",
};

export const PLATFORM_DETAILS_COPY: PlatformDetailsCopy = {
  eyebrow: "PLATFORM",
  title: "How it works in practice.",
  items: [
    {
      id: "outcome-verification",
      title: "Outcome verification",
      description:
        "Review the records behind each decision and see why an outcome passed or stayed pending.",
      ctaLabel: "Explore outcome verification",
      ctaHref: "/how-it-works",
    },
    {
      id: "contracts-rules",
      title: "Contracts & rules",
      description:
        "Agree on qualifying events, evidence requirements, and timing before results are evaluated.",
      ctaLabel: "Explore contracts & rules",
      ctaHref: "/solutions",
    },
    {
      id: "performance-billing",
      title: "Performance billing",
      description:
        "See how a verified, eligible result can feed a commercial record.",
      ctaLabel: "Explore performance billing",
      ctaHref: "/pricing",
    },
  ],
};
