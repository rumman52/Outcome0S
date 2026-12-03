export type NavItem = {
  id: string;
  label: string;
  href: string;
};

export type NavAuthLinks = {
  signIn: {
    label: string;
    href: string;
  };
  requestAccess: {
    label: string;
    href: string;
  };
};

export type NavbarProps = Readonly<{
  items?: readonly NavItem[];
  signInHref?: string;
  requestAccessHref?: string;
}>;

export type DesktopNavLinksProps = Readonly<{
  items: readonly NavItem[];
}>;

export type MobileNavLinksProps = Readonly<{
  items: readonly NavItem[];
  signInLabel: string;
  signInHref: string;
  requestAccessLabel: string;
  requestAccessHref: string;
}>;

export type FooterLinkItem = {
  label: string;
  href: string;
};

export type FooterColumn = {
  id: string;
  heading: string;
  links: readonly FooterLinkItem[];
};

export type FooterProps = Readonly<{
  tagline?: string;
  columns?: readonly FooterColumn[];
  copyright?: string;
}>;

export function isNavItem(value: unknown): value is NavItem {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.label === "string" &&
    typeof record.href === "string"
  );
}

