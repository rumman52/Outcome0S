import type { GrowthPlan } from "@/types/growth-studio.type";

export const INITIAL_GROWTH_PLAN: GrowthPlan = {
  goal: "Increase first-time purchases",
  product: "Everyday Linen Set",
  audience: "Style-conscious shoppers in Dhaka",
  platform: "Facebook and Instagram",
  duration: "4 weeks",
  budget: "৳30,000",
  offer: "Introduce breathable everyday comfort with a first-order offer.",
  metric: "Cost per verified purchase and contribution profit",
};

export const GROWTH_WORKSPACES = [
  {
    id: "research",
    title: "Market research",
    description: "Frame the market and find a promising angle.",
    number: "01",
  },
  {
    id: "strategy",
    title: "Strategy builder",
    description: "Turn an opportunity into a focused plan.",
    number: "02",
  },
  {
    id: "creative",
    title: "Creative studio",
    description: "Explore messages and review concepts.",
    number: "03",
  },
  {
    id: "experiments",
    title: "Growth experiments",
    description: "Design a test and define what to learn.",
    number: "04",
  },
] as const;
