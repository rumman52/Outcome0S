import { RequestAccessSection } from "@/components/main/home/request-access-section";
import { AiControls } from "@/components/main/security/ai-controls";
import { DataOwnership } from "@/components/main/security/data-ownership";
import { EvidenceFlow } from "@/components/main/security/evidence-flow";
import { SecurityHero } from "@/components/main/security/hero";
import { WorkspaceIsolation } from "@/components/main/security/workspace-isolation";
import { SECURITY_CTA_COPY } from "@/constants/security.constant";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security & Trust — OutcomeOS",
  description:
    "Data ownership, workspace isolation, evidence auditability, and human-approved AI controls in OutcomeOS.",
};

export default function SecurityPage() {
  return (
    <>
      <SecurityHero />
      <DataOwnership />
      <WorkspaceIsolation />
      <EvidenceFlow />
      <AiControls />
      <RequestAccessSection copy={SECURITY_CTA_COPY} />
    </>
  );
}
