import { RequestAccessSection } from "@/components/main/home/request-access-section";
import { Capabilities } from "@/components/main/platform/capabilities";
import { PlatformHero } from "@/components/main/platform/hero";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Platform — OutcomeOS",
  description:
    "Explore the OutcomeOS verification ledger, rules engine, and profit intelligence platform.",
};

export default function PlatformPage() {
  return (
    <>
      <PlatformHero />
      <Capabilities />
      <RequestAccessSection />
    </>
  );
}
