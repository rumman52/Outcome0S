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

export type PlatformHeroSectionProps = Readonly<{
  copy?: PlatformHeroCopy;
  record?: EvidenceRecord;
}>;

export type PlatformEvidencePreviewProps = Readonly<{
  record: EvidenceRecord;
}>;

export type PlatformDetailsSectionProps = Readonly<{
  copy?: PlatformDetailsCopy;
}>;

export type PlatformDetailCardProps = Readonly<{
  item: PlatformDetailItem;
}>;

export function isPlatformDetailItem(value: unknown): value is PlatformDetailItem {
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

