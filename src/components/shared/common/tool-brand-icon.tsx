import {
  FileSpreadsheet,
  PackageCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";

import { cn } from "@/lib/utils";
import type { ToolBrandId, ToolBrandIconProps } from "@/types/brand-icon.type";

export function resolveBrandIdFromProvider(provider: string): ToolBrandId {
  const value = provider.toLowerCase();
  if (value.includes("meta") || value.includes("facebook")) return "meta";
  if (value.includes("shopify")) return "shopify";
  if (value.includes("woo")) return "woocommerce";
  if (value.includes("google")) return "google-ads";
  if (value.includes("whatsapp") || value.includes("messenger"))
    return "whatsapp";
  if (value.includes("sheet") || value.includes("csv")) return "spreadsheets";
  if (value.includes("steadfast")) return "steadfast";
  if (value.includes("pathao")) return "pathao";
  if (value.includes("redx")) return "redx";
  return "outcomeos";
}

export function ToolBrandIcon({ brand, className }: ToolBrandIconProps) {
  const sizeClass = cn("size-4 shrink-0", className);

  switch (brand) {
    case "meta":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={sizeClass}>
          <path
            d="M16.9 6.5c-2.1 0-3.7 1.6-4.9 3.6-1.2-2-2.8-3.6-4.9-3.6C4.1 6.5 2 9.1 2 12.4c0 2.9 1.7 5.1 4.2 5.1 2 0 3.5-1.3 5-3.8l.8-1.3.8 1.3c1.5 2.5 3 3.8 5 3.8 2.5 0 4.2-2.2 4.2-5.1 0-3.3-2.1-5.9-5.1-5.9Zm-10.7 8.8c-1.3 0-2.1-1.2-2.1-2.9 0-2 1-3.7 2.8-3.7 1.4 0 2.6 1.3 3.8 3.3-1.4 2.2-2.7 3.3-4.5 3.3Zm11.6 0c-1.8 0-3.1-1.1-4.5-3.3 1.2-2 2.4-3.3 3.8-3.3 1.8 0 2.8 1.7 2.8 3.7 0 1.7-.8 2.9-2.1 2.9Z"
            fill="#0866FF"
          />
        </svg>
      );
    case "shopify":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={sizeClass}>
          <path
            d="M18.4 6.4a.6.6 0 0 0-.6-.5h-1.6c-.2-1.7-1.4-2.9-2.9-2.9-.5 0-1 .1-1.4.4-.4-.3-.9-.4-1.4-.4-1.5 0-2.7 1.2-2.9 2.9H6a.6.6 0 0 0-.6.5L4 19.6a.6.6 0 0 0 .6.7h14.8a.6.6 0 0 0 .6-.7L18.4 6.4ZM11.9 4.5c.6 0 1.1.5 1.3 1.4h-2.6c.2-.9.7-1.4 1.3-1.4Z"
            fill="#7AB55C"
          />
          <path
            d="M12.2 10.2c-.8-.3-1.2-.5-1.2-.9 0-.4.4-.7 1-.7.7 0 1.2.2 1.6.4l.4-1.2a3.7 3.7 0 0 0-1.9-.5c-1.6 0-2.7.9-2.7 2.2 0 1.1.8 1.7 2 2.1.8.3 1.1.5 1.1.9s-.4.8-1.1.8c-.8 0-1.5-.3-2-.6l-.4 1.3c.5.3 1.4.6 2.3.6 1.7 0 2.8-.9 2.8-2.3 0-1.1-.7-1.7-1.9-2.1Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "woocommerce":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={sizeClass}>
          <rect x="2" y="4" width="20" height="14" rx="4" fill="#7F54B3" />
          <path d="M8 18v3l3.5-3H8Z" fill="#7F54B3" />
          <path
            d="M5.6 8.3h1.4l.8 4 1.2-4h1.3l1.2 4 .8-4h1.4l-1.4 6h-1.4l-1.2-3.8-1.2 3.8H7l-1.4-6Zm10.7 0c1.4 0 2.3 1.1 2.3 3s-.9 3-2.3 3-2.3-1.1-2.3-3 .9-3 2.3-3Zm0 1.3c-.6 0-1 .7-1 1.7s.4 1.7 1 1.7 1-.7 1-1.7-.4-1.7-1-1.7Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "google-ads":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={sizeClass}>
          <path
            d="M4.2 17.5 10.1 6.3a2.1 2.1 0 0 1 3.7 2L7.9 19.5a2.1 2.1 0 0 1-3.7-2Z"
            fill="#FBBC04"
          />
          <path
            d="M13.9 6.3 19.8 17.5a2.1 2.1 0 0 1-3.7 2L10.2 8.3a2.1 2.1 0 0 1 3.7-2Z"
            fill="#4285F4"
          />
          <circle cx="6.1" cy="18.2" r="2.3" fill="#34A853" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={sizeClass}>
          <path
            d="M12 2.5a9.4 9.4 0 0 0-8.1 14.2L2.8 21l4.4-1.1A9.5 9.5 0 1 0 12 2.5Z"
            fill="#25D366"
          />
          <path
            d="M16.2 14.3c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1-.9-.4-1.7-1.1-2.3-2-.1-.2 0-.3.1-.5l.4-.5c.1-.2.1-.3.1-.5l-.6-1.5c-.2-.4-.4-.3-.5-.3h-.5c-.2 0-.5.1-.7.3-.7.7-.8 1.8-.3 2.9 1 2 2.6 3.5 4.6 4.3 1.1.4 2.1.3 2.8-.3.3-.3.5-.8.6-1.2 0-.2 0-.4-.2-.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "spreadsheets":
      return (
        <FileSpreadsheet
          className={cn(sizeClass, "text-emerald")}
          aria-hidden="true"
        />
      );
    case "steadfast":
    case "pathao":
    case "redx":
      return (
        <Truck className={cn(sizeClass, "text-emerald")} aria-hidden="true" />
      );
    default:
      return providerIconFallback(brand, sizeClass);
  }
}

function providerIconFallback(brand: ToolBrandId, sizeClass: string) {
  if (brand === "outcomeos") {
    return (
      <ShieldCheck
        className={cn(sizeClass, "text-emerald")}
        aria-hidden="true"
      />
    );
  }
  return (
    <PackageCheck
      className={cn(sizeClass, "text-emerald")}
      aria-hidden="true"
    />
  );
}
