import type {
  SettingsGroup,
  SettingsSection,
  SettingsValues,
} from "@/types/settings.type";

export const SETTINGS_NAV: {
  id: SettingsSection;
  label: string;
  description: string;
}[] = [
  { id: "personal", label: "Personal", description: "Profile and preferences" },
  { id: "workspace", label: "Workspace", description: "Business and data" },
  { id: "team", label: "Team & permissions", description: "People and access" },
  {
    id: "ai",
    label: "AI preferences",
    description: "Assistance and approvals",
  },
  {
    id: "security",
    label: "Security & privacy",
    description: "Account and data",
  },
  { id: "billing", label: "Billing & usage", description: "Plan and activity" },
];
export const SETTINGS_GROUPS: Record<SettingsSection, SettingsGroup[]> = {
  personal: [
    {
      title: "Profile",
      description: "Your personal details in this workspace.",
      fields: [
        { key: "name", label: "Full name", kind: "text" },
        { key: "email", label: "Email address", kind: "email" },
      ],
    },
    {
      title: "Preferences",
      description: "Choose how OutcomeOS feels and communicates.",
      fields: [
        {
          key: "language",
          label: "Language",
          kind: "select",
          options: ["English", "বাংলা"],
        },
        {
          key: "timezone",
          label: "Time zone",
          kind: "select",
          options: [
            "Asia/Dhaka (UTC+6)",
            "UTC",
            "Europe/London",
            "America/New_York",
          ],
        },
        {
          key: "theme",
          label: "Appearance",
          description:
            "Theme customization is planned; light appearance is currently used.",
          disabled: true,
          kind: "select",
          options: ["System", "Light", "Dark"],
        },
        {
          key: "notifications",
          label: "Email notifications",
          description: "Receive updates about outcomes and workspace activity.",
          kind: "switch",
        },
      ],
    },
  ],
  workspace: [
    {
      title: "Business information",
      description: "Details used to describe your workspace.",
      fields: [
        { key: "business", label: "Business name", kind: "text" },
        {
          key: "category",
          label: "Business category",
          kind: "select",
          options: ["E-commerce", "F-commerce & COD", "Agency", "Services"],
        },
        {
          key: "currency",
          label: "Currency",
          kind: "select",
          options: ["BDT", "USD", "GBP", "EUR"],
        },
        {
          key: "goal",
          label: "Primary business goal",
          kind: "select",
          options: [
            "Increase contribution profit",
            "Improve verification",
            "Reduce returns",
            "Grow revenue",
          ],
        },
      ],
    },
    {
      title: "Workspace preferences",
      description: "Set the defaults your team sees.",
      fields: [
        {
          key: "week",
          label: "Start of week",
          kind: "select",
          options: ["Saturday", "Sunday", "Monday"],
        },
        {
          key: "sources",
          label: "Highlight data source updates",
          description: "Show source freshness reminders in the workspace.",
          kind: "switch",
        },
      ],
    },
  ],
  team: [],
  ai: [
    {
      title: "Assistance",
      description:
        "Choose how assistance should be presented. AI services are planned.",
      fields: [
        {
          key: "assistance",
          label: "Show AI assistance",
          description: "Display suggested insights in your workspace.",
          kind: "switch",
        },
        {
          key: "aiLanguage",
          label: "Preferred response language",
          kind: "select",
          options: ["English", "বাংলা"],
        },
        {
          key: "recommendations",
          label: "Recommendation focus",
          kind: "select",
          options: ["Profitability", "Growth", "Verification quality"],
        },
      ],
    },
    {
      title: "Guardrails",
      description: "Set your preferences for future agent actions.",
      fields: [
        {
          key: "agent",
          label: "Allow agent recommendations",
          description:
            "Agents may propose actions for your review when available.",
          kind: "switch",
        },
        {
          key: "approval",
          label: "Require human approval",
          description: "Keep a person in control of proposed actions.",
          kind: "switch",
        },
        {
          key: "budget",
          label: "Monthly marketing budget limit (BDT)",
          kind: "number",
        },
      ],
    },
  ],
  security: [
    {
      title: "Privacy preferences",
      description: "Choose your workspace communication preferences.",
      fields: [
        {
          key: "privacy",
          label: "Product improvement communications",
          description: "Allow occasional requests for feedback.",
          kind: "switch",
        },
      ],
    },
  ],
  billing: [],
};
export const INITIAL_SETTINGS: SettingsValues = {
  name: "Ayesha Rahman",
  email: "ayesha@dhakathread.com",
  language: "English",
  timezone: "Asia/Dhaka (UTC+6)",
  theme: "System",
  notifications: true,
  business: "Dhaka Thread",
  category: "E-commerce",
  currency: "BDT",
  goal: "Increase contribution profit",
  week: "Saturday",
  sources: true,
  assistance: true,
  aiLanguage: "English",
  recommendations: "Profitability",
  agent: true,
  approval: true,
  budget: "50000",
  privacy: false,
};
