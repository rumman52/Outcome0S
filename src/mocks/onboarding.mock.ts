import type {
  CurrencyCode,
  DemoWorkspacePreviewItem,
} from "@/types/onboarding.type";

export const DEMO_WORKSPACE_PREVIEW: Record<
  CurrencyCode,
  DemoWorkspacePreviewItem
> = {
  BDT: {
    collectedRevenue: "৳4,82,400",
    reportedRevenue: "৳5,64,000",
    codReturnRate: "14.5%",
    verifiedProfit: "৳1,46,200",
    sampleOrderId: "ORD-88412",
    sampleCourier: "Steadfast · Delivered & Settled",
  },
  USD: {
    collectedRevenue: "$4,820",
    reportedRevenue: "$5,640",
    codReturnRate: "14.5%",
    verifiedProfit: "$1,460",
    sampleOrderId: "ORD-88412",
    sampleCourier: "Courier · Delivered & Settled",
  },
  GBP: {
    collectedRevenue: "£3,810",
    reportedRevenue: "£4,450",
    codReturnRate: "14.5%",
    verifiedProfit: "£1,150",
    sampleOrderId: "ORD-88412",
    sampleCourier: "Courier · Delivered & Settled",
  },
  EUR: {
    collectedRevenue: "€4,410",
    reportedRevenue: "€5,160",
    codReturnRate: "14.5%",
    verifiedProfit: "€1,340",
    sampleOrderId: "ORD-88412",
    sampleCourier: "Courier · Delivered & Settled",
  },
};

export const CSV_PREVIEW_COLUMNS = [
  "order_id",
  "campaign_name",
  "courier_status",
  "collected_amount",
] as const;

export const CSV_SAMPLE_ROWS = [
  {
    orderId: "DH-1042",
    campaign: "Eid Linen Drop",
    status: "Delivered",
    amount: "৳2,450",
  },
  {
    orderId: "DH-1043",
    campaign: "Eid Linen Drop",
    status: "Returned",
    amount: "৳0",
  },
] as const;
