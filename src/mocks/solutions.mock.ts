import type { SolutionProfile } from "@/types/solutions.type";

/**
 * Interactive solution profiles used in the Solutions page showcase (BDT demo).
 */
export const SOLUTION_PROFILES_MOCK: readonly SolutionProfile[] = [
  {
    id: "ecommerce",
    tabLabel: "E-commerce",
    eyebrow: "D2C & ONLINE STORES",
    title: "Verify net contribution after returns and gateway fees.",
    challenge:
      "Shopify and WooCommerce pixels fire at checkout, before cancellations, exchanges, or payment failures happen.",
    solution:
      "OutcomeOS holds each order until delivery confirmation and payment settlement clear the 7-day return window.",
    ruleVersion: "Rule v2.1 · 7-day return window",
    recordCode: "OUTCOME RECORD / EC-2091",
    recordTitle: "Delivered & settled",
    recordSubtitle: "Order #EC-2091 · Dhaka Loom Co. · ৳4,850",
    statusLabel: "Verified",
    statusVariant: "verified",
    kpis: [
      { label: "Reported sales", value: "৳4,82,000", note: "194 checkouts" },
      { label: "Verified revenue", value: "৳3,96,400", note: "161 settled" },
      {
        label: "Net contribution",
        value: "৳1,18,900",
        note: "After COGS & ads",
      },
    ],
    breakdownTitle: "Order outcome breakdown (30-day sample)",
    breakdownSegments: [
      {
        label: "Delivered & paid",
        sharePercent: 76,
        amountBdt: "৳3,96,400",
        tone: "verified",
      },
      {
        label: "In transit / pending",
        sharePercent: 14,
        amountBdt: "৳51,200",
        tone: "pending",
      },
      {
        label: "Returned / cancelled",
        sharePercent: 10,
        amountBdt: "৳34,400",
        tone: "rejected",
      },
    ],
    steps: [
      {
        sequence: "01",
        label: "Storefront checkout captured",
        timestamp: "10:12",
      },
      {
        sequence: "02",
        label: "Courier POD signed by recipient",
        timestamp: "16:40",
      },
      {
        sequence: "03",
        label: "SSLCommerz payout settled",
        timestamp: "18:05",
      },
    ],
  },
  {
    id: "f-commerce",
    tabLabel: "F-commerce & COD",
    eyebrow: "FACEBOOK & MESSENGER COMMERCE",
    title: "Tie Messenger orders to real COD cash collected.",
    challenge:
      "F-commerce merchants boost posts and close orders in DMs, but 1 in 4 COD parcels bounce back unpaid.",
    solution:
      "Connect Messenger order tags with Steadfast, Pathao, or RedX status webhooks so only collected cash counts.",
    ruleVersion: "Rule v1.2 · COD remittance",
    recordCode: "OUTCOME RECORD / FC-884",
    recordTitle: "COD cash collected",
    recordSubtitle: "Order #FC-884 · Mirpur, Dhaka · Pathao COD",
    statusLabel: "Verified",
    statusVariant: "verified",
    kpis: [
      { label: "DM orders booked", value: "240", note: "Meta + Messenger" },
      { label: "COD collected", value: "186", note: "77.5% delivery rate" },
      { label: "Verified profit", value: "৳74,200", note: "After RTO & fees" },
    ],
    breakdownTitle: "COD parcel settlement mix (BDT sample)",
    breakdownSegments: [
      {
        label: "COD settled",
        sharePercent: 77,
        amountBdt: "৳2,79,000",
        tone: "verified",
      },
      {
        label: "Out for delivery",
        sharePercent: 9,
        amountBdt: "৳32,400",
        tone: "pending",
      },
      {
        label: "RTO / refused",
        sharePercent: 14,
        amountBdt: "৳50,600",
        tone: "rejected",
      },
    ],
    steps: [
      {
        sequence: "01",
        label: "Messenger order confirmed (৳1,500)",
        timestamp: "11:04",
      },
      {
        sequence: "02",
        label: "Pathao courier marked delivered",
        timestamp: "15:28",
      },
      { sequence: "03", label: "COD remittance deposited", timestamp: "19:10" },
    ],
  },
  {
    id: "agencies",
    tabLabel: "Marketing agencies",
    eyebrow: "PERFORMANCE & GROWTH AGENCIES",
    title: "Prove agency impact with client-auditable records.",
    challenge:
      "Clients distrust ad-platform ROAS screenshots when finance sees lower net deposits and higher returns.",
    solution:
      "Share a read-only verification view where every billed outcome links directly to its underlying proof.",
    ruleVersion: "Rule v3.0 · Agency SLA",
    recordCode: "OUTCOME RECORD / AG-312",
    recordTitle: "Eligible for billing",
    recordSubtitle: "Client: Kaya Skincare BD · Verified cycle",
    statusLabel: "Verified",
    statusVariant: "verified",
    kpis: [
      { label: "Client ad spend", value: "৳2,10,000", note: "Meta + Google" },
      { label: "Reported ROAS", value: "4.6x", note: "Ad manager view" },
      { label: "Verified ROAS", value: "3.4x", note: "Settled cash basis" },
    ],
    breakdownTitle: "Attributed revenue quality (BDT sample)",
    breakdownSegments: [
      {
        label: "Verified eligible",
        sharePercent: 74,
        amountBdt: "৳7,14,000",
        tone: "verified",
      },
      {
        label: "Pending review",
        sharePercent: 16,
        amountBdt: "৳1,54,000",
        tone: "pending",
      },
      {
        label: "Excluded (RTO)",
        sharePercent: 10,
        amountBdt: "৳96,000",
        tone: "rejected",
      },
    ],
    steps: [
      {
        sequence: "01",
        label: "Campaign UTMs matched to orders",
        timestamp: "Day 01",
      },
      {
        sequence: "02",
        label: "7-day return exclusions applied",
        timestamp: "Day 08",
      },
      {
        sequence: "03",
        label: "Client & agency signed off ledger",
        timestamp: "Day 30",
      },
    ],
  },
  {
    id: "services",
    tabLabel: "Service & lead-gen",
    eyebrow: "CLINICS, EDUCATION & B2B",
    title: "Separate attended bookings from no-shows.",
    challenge:
      "Optimizing ads for raw form submissions rewards low-intent leads that never answer or attend.",
    solution:
      "Verify check-in attendance, deposit settlement, or sales acceptance before marking a lead as won.",
    ruleVersion: "Rule v1.4 · 5-day SLA",
    recordCode: "OUTCOME RECORD / SV-519",
    recordTitle: "Attendance pending",
    recordSubtitle: "Booking #SV-519 · Consultation slot · 16:00",
    statusLabel: "Pending",
    statusVariant: "pending",
    kpis: [
      { label: "Leads captured", value: "148", note: "Forms & WhatsApp" },
      { label: "Attended / accepted", value: "89", note: "60.1% show rate" },
      { label: "Cost per verified", value: "৳620", note: "Down 24% MoM" },
    ],
    breakdownTitle: "Lead & booking qualification mix",
    breakdownSegments: [
      {
        label: "Attended / accepted",
        sharePercent: 60,
        amountBdt: "89 leads",
        tone: "verified",
      },
      {
        label: "Scheduled / awaiting",
        sharePercent: 22,
        amountBdt: "33 leads",
        tone: "pending",
      },
      {
        label: "No-show / rejected",
        sharePercent: 18,
        amountBdt: "26 leads",
        tone: "rejected",
      },
    ],
    steps: [
      {
        sequence: "01",
        label: "WhatsApp booking confirmed",
        timestamp: "09:40",
      },
      {
        sequence: "02",
        label: "Reminder & deposit link sent",
        timestamp: "12:00",
      },
      {
        sequence: "03",
        label: "Awaiting front-desk check-in",
        timestamp: "16:00",
      },
    ],
  },
];
