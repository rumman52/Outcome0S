import type { EvidenceRecord } from "@/types/home.type";

export type PlatformHeroCopy = {
  eyebrow: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
};

export type PlatformDetailItem = {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
};

export type PlatformDetailsCopy = {
  eyebrow: string;
  title: string;
  items: readonly PlatformDetailItem[];
};

export type PlatformHeroProps = Readonly<{
  copy?: PlatformHeroCopy;
  record?: EvidenceRecord;
}>;

export type EvidenceCardProps = Readonly<{
  record: EvidenceRecord;
}>;

export type CapabilitiesProps = Readonly<{
  copy?: PlatformDetailsCopy;
}>;

export type CapabilityCardProps = Readonly<{
  item: PlatformDetailItem;
}>;

export function isPlatformDetailItem(
  value: unknown,
): value is PlatformDetailItem {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.title === "string" &&
    typeof record.description === "string" &&
    typeof record.ctaLabel === "string" &&
    typeof record.ctaHref === "string"
  );
}
