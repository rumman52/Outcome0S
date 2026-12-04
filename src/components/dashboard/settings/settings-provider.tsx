"use client";

import { createContext, useContext, useState } from "react";
import { INITIAL_SETTINGS } from "@/mocks/settings.mock";
import type {
  SettingsContextValue,
  SettingsProviderProps,
  SettingsValues,
} from "@/types/settings.type";

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: SettingsProviderProps) {
  const [saved, setSaved] = useState<SettingsValues>(INITIAL_SETTINGS);
  const [values, setValues] = useState<SettingsValues>(INITIAL_SETTINGS);
  return (
    <SettingsContext.Provider value={{ saved, setSaved, values, setValues }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error("SettingsProvider is missing.");
  return context;
}
