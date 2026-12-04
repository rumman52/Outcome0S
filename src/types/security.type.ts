export type SecurityStatusTone = "prototype" | "planned";

export type SecurityAnchor = {
  id: string;
  label: string;
  href: string;
};

export type ArchitectureBoundaryItem = {
  id: string;
  layer: string;
  statusLabel: string;
  tone: SecurityStatusTone;
  detail: string;
};

export type SecurityHeroCopy = {
  eyebrow: string;
  headlinePrimary: string;
  headlineAccent: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  anchors: readonly SecurityAnchor[];
  panelTitle: string;
  panelBadge: string;
  boundaries: readonly ArchitectureBoundaryItem[];
};

export type SecurityPillarCard = {
  id: string;
  category: "ownership" | "privacy";
  eyebrow: string;
  title: string;
  description: string;
  points: readonly string[];
  statusLabel: string;
  tone: SecurityStatusTone;
};

export type WorkspaceBoundaryNode = {
  id: string;
  workspaceName: string;
  tenantId: string;
  currency: string;
  members: string;
  connectors: readonly string[];
  ledgerScope: string;
};

export type RolePermissionRow = {
  id: string;
  role: string;
  viewLedger: string;
  editRules: string;
  approveSpend: string;
  exportData: string;
};

export type EvidenceFlowStage = {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  artifact: string;
  controlNote: string;
};

export type ProviderScopeCard = {
  id: string;
  provider: string;
  category: string;
  requestedScope: string;
  excludedScope: string;
  statusLabel: string;
};

export type ApprovalRuleItem = {
  id: string;
  action: string;
  aiCapability: string;
  humanGate: string;
  exampleImpact: string;
};

export type RetentionControlItem = {
  id: string;
  title: string;
  windowLabel: string;
  description: string;
  statusLabel: string;
};

