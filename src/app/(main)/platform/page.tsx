import { RequestAccessSection } from "@/components/main/home/request-access-section";
import { Capabilities } from "@/components/main/platform/capabilities";
import { PlatformHero } from "@/components/main/platform/hero";

export default function PlatformPage() {
  return (
    <>
      <PlatformHero />
      <Capabilities />
      <RequestAccessSection />
    </>
  );
}

