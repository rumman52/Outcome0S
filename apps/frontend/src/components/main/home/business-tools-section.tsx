import { ToolBrandIcon } from "@/components/shared/common/tool-brand-icon";
import type { ToolBrandId } from "@/types/brand-icon.type";

const EXISTING_BUSINESS_TOOLS: readonly {
  id: ToolBrandId;
  label: string;
}[] = [
  { id: "meta", label: "Meta Ads" },
  { id: "shopify", label: "Shopify" },
  { id: "woocommerce", label: "WooCommerce" },
  { id: "google-ads", label: "Google Ads" },
  { id: "whatsapp", label: "WhatsApp Business" },
  { id: "spreadsheets", label: "Spreadsheets & CSV" },
];

export function BusinessToolsSection() {
  return (
    <section
      aria-labelledby="business-tools-heading"
      className="w-full border-b border-border bg-card py-10 lg:py-12"
    >
      <div className="container flex flex-col items-center gap-6 text-center">
        <p
          id="business-tools-heading"
          className="text-sm font-medium text-muted-foreground"
        >
          Designed to work with your existing business tools
        </p>

        <ul className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {EXISTING_BUSINESS_TOOLS.map((tool) => (
            <li
              key={tool.id}
              className="flex flex-col items-center gap-2"
              title={tool.label}
            >
              <span className="flex size-12 items-center justify-center rounded-full border border-border bg-background shadow-xs">
                <ToolBrandIcon brand={tool.id} className="size-6" />
              </span>
              <span className="text-[0.6875rem] font-medium text-muted-foreground">
                {tool.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
