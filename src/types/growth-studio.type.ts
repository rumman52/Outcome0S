export type GrowthView =
  "overview" | "research" | "strategy" | "creative" | "experiments";

export type GrowthPlan = {
  goal: string;
  product: string;
  audience: string;
  platform: string;
  duration: string;
  budget: string;
  offer: string;
  metric: string;
};

export type GrowthViewProps = {
  onNavigate: (view: GrowthView) => void;
};

export type StrategyProps = {
  plan: GrowthPlan;
  onChange: (field: keyof GrowthPlan, value: string) => void;
};
