import { RequestAccessSection } from "@/components/main/home/request-access-section";
import { PlatformDetailsSection } from "@/components/main/platform/platform-details-section";
import { PlatformHeroSection } from "@/components/main/platform/platform-hero-section";

export default function PlatformPage() {
  return (
    <>
      <PlatformHeroSection />
      <PlatformDetailsSection />
      <RequestAccessSection />
    </>
  );
}

