import type {
  AiRecommendationData,
  ApprovalProposalItem,
} from "@/types/how-it-works.type";

export const AI_RECOMMENDATION_MOCK: AiRecommendationData = {
  badgeLabel: "Illustrative AI Prototype",
  title: "Reallocate budget away from high-RTO COD zones",
  observation:
    "Ad Set 'Dhaka_Linen_Broad' reports 4.1x platform ROAS, but verified courier logs show a 29% RTO rate in outer COD zones.",
  evidenceCitations: [
    "42 RTO orders verified in last 14 days",
    "৳ 14,700 unrecoverable courier & return fees",
    "Verified under Rule v2.4 (Delivered + Settled)",
  ],
  proposedAction:
    "Shift ৳ 3,500/day from 'Dhaka_Linen_Broad' to 'Dhaka_Retarget_Prepaid' (94% verified delivery rate).",
  projectedImpact: "+ ৳ 28,400 estimated monthly contribution profit",
};

export const APPROVAL_PROPOSALS_MOCK: readonly ApprovalProposalItem[] = [
  {
    id: "prop-1",
    title: "Shift ৳ 3,500/day to Prepaid Retargeting",
    scope: "Meta Ads · Dhaka Metro",
    expectedImpact: "+ ৳ 28,400 / mo contribution",
    riskNote: "Capped at 20% daily budget delta",
    defaultState: "pending",
  },
  {
    id: "prop-2",
    title: "Require phone confirmation for SKU-104 COD",
    scope: "Order Rule v2.5 · Outer Zones",
    expectedImpact: "- 11% projected RTO rate",
    riskNote: "Applies only to first-time COD buyers",
    defaultState: "pending",
  },
];

