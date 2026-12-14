import type { Contract, Rule, RuleTemplate } from "@/types/rules.type";

export const RULE_TEMPLATES: RuleTemplate[] = [
  {
    id: "order",
    name: "Delivered and paid order",
    outcome: "Order",
    evidence: ["Order placed", "Delivery confirmed", "Payment collected"],
    rejection: "Cancelled, returned or unpaid order",
    result: "Count one verified order after delivery and payment.",
  },
  {
    id: "booking",
    name: "Attended booking",
    outcome: "Booking",
    evidence: ["Booking confirmed", "Attendance recorded"],
    rejection: "Cancelled booking or no-show",
    result: "Count one verified attended booking.",
  },
  {
    id: "lead",
    name: "Accepted qualified lead",
    outcome: "Lead",
    evidence: ["Lead submitted", "Qualification accepted"],
    rejection: "Duplicate, invalid or declined lead",
    result: "Count one accepted qualified lead.",
  },
  {
    id: "subscription",
    name: "Paid and activated subscription",
    outcome: "Subscription",
    evidence: ["Payment collected", "Subscription activated"],
    rejection: "Failed payment or cancelled activation",
    result: "Count one paid, active subscription.",
  },
];

export const INITIAL_CONTRACTS: Contract[] = [
  {
    id: "c1",
    name: "Commerce outcome agreement",
    version: "v2.4",
    owner: "Nadia Rahman",
    outcome: "Order",
    effective: "01 Oct 2026",
    status: "Active",
  },
  {
    id: "c2",
    name: "Lead qualification agreement",
    version: "v1.2",
    owner: "Arif Hasan",
    outcome: "Lead",
    effective: "15 Sep 2026",
    status: "Active",
  },
  {
    id: "c3",
    name: "Booking verification terms",
    version: "v1.0",
    owner: "Nadia Rahman",
    outcome: "Booking",
    effective: "Not set",
    status: "Draft",
  },
  {
    id: "c4",
    name: "Subscription growth agreement",
    version: "v1.0",
    owner: "Samira Khan",
    outcome: "Subscription",
    effective: "Proposed",
    status: "Pending approval",
  },
];

export const INITIAL_RULES: Rule[] = [
  {
    id: "r1",
    name: "Delivered orders · Bangladesh",
    template: RULE_TEMPLATES[0],
    operator: "AND",
    window: "30 days",
    exclusion: "Cancelled, returned or unpaid order",
    status: "Active",
  },
  {
    id: "r2",
    name: "Qualified agency leads",
    template: RULE_TEMPLATES[2],
    operator: "AND",
    window: "14 days",
    exclusion: "Duplicate, invalid or declined lead",
    status: "Active",
  },
];
