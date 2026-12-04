import {
  Database,
  FileSpreadsheet,
  Layers,
  SkipForward,
  Sparkles,
} from "lucide-react";

import type {
  BudgetTierDetail,
  BudgetTierId,
  CurrencyCode,
  DataSourceModeOption,
  LanguageCode,
  OptionalConnectorItem,
  SelectOption,
  WorkspaceModeOption,
} from "@/types/onboarding.type";

export const TEAM_SIZE_OPTIONS: SelectOption[] = [
  { value: "solo", label: "Solo founder" },
  { value: "2-5", label: "2–5 team members" },
  { value: "6-20", label: "6–20 team members" },
  { value: "20-plus", label: "20+ / Agency team" },
];

export const SALES_CHANNEL_OPTIONS: SelectOption[] = [
  { value: "social-cod", label: "Facebook / Messenger / WhatsApp (COD)" },
  { value: "webstore", label: "Website (Shopify / WooCommerce / Custom)" },
  { value: "hybrid", label: "Both social commerce & website" },
  { value: "services", label: "Service bookings & lead-gen" },
];

export const CURRENCY_OPTIONS: SelectOption<CurrencyCode>[] = [
  { value: "BDT", label: "BDT (৳) — Bangladeshi Taka" },
  { value: "USD", label: "USD ($) — US Dollar" },
  { value: "GBP", label: "GBP (£) — British Pound" },
  { value: "EUR", label: "EUR (€) — Euro" },
];

export const LANGUAGE_OPTIONS: SelectOption<LanguageCode>[] = [
  { value: "en", label: "English" },
  { value: "bn", label: "বাংলা (Bengali)" },
];

export const BUDGET_TIER_ORDER: readonly BudgetTierId[] = [
  "starter",
  "growth",
  "scale",
  "enterprise",
];

export const BUDGET_TIER_LABELS: Record<
  CurrencyCode,
  Record<BudgetTierId, BudgetTierDetail>
> = {
  BDT: {
    starter: { title: "Starter", range: "Under ৳50,000 / mo" },
    growth: { title: "Growing", range: "৳50,000 – ৳2,00,000 / mo" },
    scale: { title: "Scaling", range: "৳2,00,000 – ৳10,00,000 / mo" },
    enterprise: { title: "High Volume", range: "৳10,00,000+ / mo" },
  },
  USD: {
    starter: { title: "Starter", range: "Under $500 / mo" },
    growth: { title: "Growing", range: "$500 – $2,500 / mo" },
    scale: { title: "Scaling", range: "$2,500 – $10,000 / mo" },
    enterprise: { title: "High Volume", range: "$10,000+ / mo" },
  },
  GBP: {
    starter: { title: "Starter", range: "Under £400 / mo" },
    growth: { title: "Growing", range: "£400 – £2,000 / mo" },
    scale: { title: "Scaling", range: "£2,000 – £8,000 / mo" },
    enterprise: { title: "High Volume", range: "£8,000+ / mo" },
  },
  EUR: {
    starter: { title: "Starter", range: "Under €450 / mo" },
    growth: { title: "Growing", range: "€450 – €2,200 / mo" },
    scale: { title: "Scaling", range: "€2,200 – €9,000 / mo" },
    enterprise: { title: "High Volume", range: "€9,000+ / mo" },
  },
};

export const DATA_SOURCE_MODES: readonly DataSourceModeOption[] = [
  {
    id: "csv",
    title: "Start with CSV / Spreadsheet",
    description: "Upload or preview orders from your sheet or courier portal.",
    icon: FileSpreadsheet,
    badge: "Easiest",
  },
  {
    id: "connectors",
    title: "Select platforms to connect later",
    description: "Pick optional apps without signing in right now.",
    icon: Database,
  },
  {
    id: "skip",
    title: "Skip data sources for now",
    description: "Explore the workspace first and add data anytime.",
    icon: SkipForward,
  },
];

export const WORKSPACE_MODES: readonly WorkspaceModeOption[] = [
  {
    id: "demo",
    title: "Explore with sample business data",
    subtitle:
      "Start with pre-loaded merchant orders, COD returns, and ad spend to see how profit tracking works.",
    badge: "Recommended",
    icon: Sparkles,
  },
  {
    id: "clean",
    title: "Start with an empty workspace",
    subtitle:
      "Begin with a clean slate ready for your own spreadsheet or store data.",
    badge: "Clean slate",
    icon: Layers,
  },
];

export const OPTIONAL_CONNECTORS: readonly OptionalConnectorItem[] = [
  {
    id: "meta-ads",
    name: "Meta Ads",
    category: "Ads & Messaging",
    note: "Campaign spend",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Business",
    category: "Ads & Messaging",
    note: "Order confirmations",
  },
  {
    id: "google-ads",
    name: "Google Ads",
    category: "Ads & Messaging",
    note: "Search & shopping spend",
  },
  {
    id: "shopify",
    name: "Shopify",
    category: "Storefront",
    note: "Order & refund sync",
  },
  {
    id: "woocommerce",
    name: "WooCommerce",
    category: "Storefront",
    note: "Store order ledger",
  },
  {
    id: "steadfast",
    name: "Steadfast Courier",
    category: "Courier & COD",
    note: "COD delivery & payouts",
  },
  {
    id: "pathao",
    name: "Pathao Courier",
    category: "Courier & COD",
    note: "Parcel & return tracking",
  },
  {
    id: "redx",
    name: "RedX",
    category: "Courier & COD",
    note: "COD settlement matching",
  },
];
