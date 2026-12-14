export type RuleTemplate = {
  id: string;
  name: string;
  outcome: string;
  evidence: string[];
  rejection: string;
  result: string;
};

export type Contract = {
  id: string;
  name: string;
  version: string;
  owner: string;
  outcome: string;
  effective: string;
  status: "Active" | "Draft" | "Pending approval";
};

export type Rule = {
  id: string;
  name: string;
  template: RuleTemplate;
  operator: "AND" | "OR";
  window: string;
  exclusion: string;
  status: "Active" | "Draft" | "Pending approval";
};

export type RuleBuilderProps = {
  open: boolean;
  onClose: () => void;
  onSave: (rule: Rule) => void;
};

export type ContractDetailProps = {
  contract: Contract | null;
  onClose: () => void;
};

export type TemplateGalleryProps = {
  onChoose: (template: RuleTemplate) => void;
};

export type RuleBuilderPanelProps = RuleBuilderProps & {
  template: RuleTemplate;
};

export type ContractListProps = {
  contracts: Contract[];
  onSelect: (contract: Contract) => void;
};

export type RulesSummaryProps = { contracts: Contract[]; rules: Rule[] };
export type RulePreviewProps = {
  name: string;
  operator: "AND" | "OR";
  window: string;
  exclusion: string;
  template: RuleTemplate;
};
