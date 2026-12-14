export type ToolBrandId =
  | "meta"
  | "shopify"
  | "woocommerce"
  | "google-ads"
  | "whatsapp"
  | "spreadsheets"
  | "steadfast"
  | "pathao"
  | "redx"
  | "outcomeos";

export type ToolBrandIconProps = {
  brand: ToolBrandId;
  className?: string;
};
