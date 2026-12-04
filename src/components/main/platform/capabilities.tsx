import { CapabilityCard } from "@/components/main/platform/capability-card";
import { PLATFORM_DETAILS_COPY } from "@/constants/platform.constant";

import type { CapabilitiesProps } from "@/types/platform.type";

export function Capabilities({
  copy = PLATFORM_DETAILS_COPY,
}: CapabilitiesProps) {
  return (
    <section
      aria-labelledby="platform-details-heading"
      className="w-full bg-card py-16 lg:py-[5.25rem]"
    >
      <div className="container flex flex-col gap-[1.875rem]">
        <div className="flex flex-col items-start gap-[0.6875rem]">
          <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
            {copy.eyebrow}
          </p>
          <h2
            id="platform-details-heading"
            className="font-heading text-3xl font-semibold tracking-[-0.052em] text-foreground sm:text-4xl lg:text-[3.25rem] lg:leading-[1.115]"
          >
            {copy.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {copy.items.map((item) => (
            <CapabilityCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

