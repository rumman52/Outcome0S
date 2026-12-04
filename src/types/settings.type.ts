import type { Dispatch, ReactNode, SetStateAction } from "react";

export type SettingsSection =
  "personal" | "workspace" | "team" | "ai" | "security" | "billing";
export type SettingsField = {
  key: string;
  label: string;
  description?: string;
  kind: "text" | "email" | "number" | "select" | "switch";
  options?: string[];
  disabled?: boolean;
};
export type SettingsGroup = {
  title: string;
  description: string;
  fields: SettingsField[];
};
export type SettingsValues = Record<string, string | boolean>;
export type SettingsFormProps = {
  groups: SettingsGroup[];
  values: SettingsValues;
  errors: Record<string, string>;
  onChange: (key: string, value: string | boolean) => void;
};
export type SettingsExtraProps = { section: SettingsSection };

export type SettingsProviderProps = { children: ReactNode };
export type SettingsContextValue = {
  saved: SettingsValues;
  values: SettingsValues;
  setSaved: Dispatch<SetStateAction<SettingsValues>>;
  setValues: Dispatch<SetStateAction<SettingsValues>>;
};
