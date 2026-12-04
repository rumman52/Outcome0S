export type StatusScreenVariant = "not-found" | "error";

export type StatusIllustrationProps = {
  variant: StatusScreenVariant;
};

export type StatusScreenProps = {
  variant: StatusScreenVariant;
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref?: string;
  onPrimaryClick?: () => void;
  secondaryLabel: string;
  secondaryHref: string;
  showBrand?: boolean;
  fullViewport?: boolean;
};

