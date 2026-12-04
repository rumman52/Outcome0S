import type {
  AgencyClientRow,
  CourierOrderRecord,
} from "@/types/solutions.type";

/**
 * Sample Bangladeshi COD & e-commerce reconciliation rows (BDT demo).
 */
export const COURIER_RECONCILIATION_MOCK: readonly CourierOrderRecord[] = [
  {
    orderId: "#DH-4821",
    merchant: "Dhaka Loom Co.",
    courier: "Steadfast",
    amountBdt: "৳3,200",
    marginBdt: "৳940",
    statusLabel: "Verified",
    statusVariant: "verified",
  },
  {
    orderId: "#DH-4822",
    merchant: "Kaya Skincare BD",
    courier: "Pathao",
    amountBdt: "৳1,850",
    marginBdt: "৳510",
    statusLabel: "Verified",
    statusVariant: "verified",
  },
  {
    orderId: "#DH-4823",
    merchant: "UrbanStride",
    courier: "RedX",
    amountBdt: "৳2,450",
    marginBdt: "৳0",
    statusLabel: "RTO · Excluded",
    statusVariant: "rejected",
  },
  {
    orderId: "#DH-4824",
    merchant: "Dhaka Loom Co.",
    courier: "Steadfast",
    amountBdt: "৳4,100",
    marginBdt: "৳1,180",
    statusLabel: "Pending COD",
    statusVariant: "pending",
  },
];

/**
 * Sample agency client portfolio rows (BDT demo).
 */
export const AGENCY_PORTFOLIO_MOCK: readonly AgencyClientRow[] = [
  {
    clientName: "Kaya Skincare BD",
    channel: "Meta Ads + COD",
    spendBdt: "৳2,10,000",
    reportedRoas: "4.6x",
    verifiedRoas: "3.4x",
    feeStatus: "Eligible · Approved",
    statusVariant: "verified",
  },
  {
    clientName: "UrbanStride Footwear",
    channel: "Meta + Google",
    spendBdt: "৳1,65,000",
    reportedRoas: "3.9x",
    verifiedRoas: "2.8x",
    feeStatus: "Eligible · Approved",
    statusVariant: "verified",
  },
  {
    clientName: "CarePoint Diagnostics",
    channel: "Lead Forms",
    spendBdt: "৳95,000",
    reportedRoas: "5.1x",
    verifiedRoas: "3.7x",
    feeStatus: "2 days to close",
    statusVariant: "pending",
  },
];

