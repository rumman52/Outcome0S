"use client";

import { useState } from "react";
import { useSettings } from "@/components/dashboard/settings/settings-provider";
import { SettingsExtra } from "@/components/dashboard/settings/settings-extra";
import { SettingsSecurity } from "@/components/dashboard/settings/settings-security";
import { SettingsForm } from "@/components/dashboard/settings/settings-form";
import { Button } from "@/components/ui/button";
import { SETTINGS_GROUPS, SETTINGS_NAV } from "@/mocks/settings.mock";
import { cn } from "@/lib/utils";
import type { SettingsSection } from "@/types/settings.type";

export function SettingsWorkspace() {
  const [section, setSection] = useState<SettingsSection>("personal");
  const { saved, setSaved, values, setValues } = useSettings();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const groups = SETTINGS_GROUPS[section];
  const keys = groups.flatMap((group) =>
    group.fields.map((field) => field.key),
  );
  const dirty = keys.some((key) => values[key] !== saved[key]);
  function change(key: string, value: string | boolean) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
    setMessage("");
  }
  function cancel() {
    setValues((current) => ({
      ...current,
      ...Object.fromEntries(keys.map((key) => [key, saved[key]])),
    }));
    setErrors({});
    setMessage("Changes discarded.");
  }
  function save() {
    const next: Record<string, string> = {};
    if (section === "personal") {
      if (!String(values.name).trim()) next.name = "Enter your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(values.email)))
        next.email = "Enter a valid email address.";
    }
    if (section === "workspace" && !String(values.business).trim())
      next.business = "Enter a business name.";
    if (
      section === "ai" &&
      (String(values.budget).trim() === "" ||
        Number(values.budget) < 0 ||
        !Number.isFinite(Number(values.budget)))
    )
      next.budget = "Enter a valid budget of zero or more.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaved((current) => ({
      ...current,
      ...Object.fromEntries(keys.map((key) => [key, values[key]])),
    }));
    setMessage("Changes saved until you reload or leave the dashboard.");
  }
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:gap-12">
      <nav
        aria-label="Settings sections"
        className="flex shrink-0 gap-1 overflow-x-auto pb-2 lg:w-56 lg:flex-col lg:overflow-visible"
      >
        <p className="hidden px-3 pb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase lg:block">
          Settings
        </p>
        {SETTINGS_NAV.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-current={section === item.id ? "page" : undefined}
            onClick={() => {
              setSection(item.id);
              setErrors({});
              setMessage("");
            }}
            className={cn(
              "min-w-fit rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring lg:min-w-0",
              section === item.id
                ? "bg-secondary text-foreground"
                : "text-muted-foreground",
            )}
          >
            <span className="block">{item.label}</span>
            <span className="hidden text-xs font-normal text-muted-foreground lg:block">
              {item.description}
            </span>
          </button>
        ))}
      </nav>
      <div className="min-w-0 flex-1">
        <div className="mb-7 flex flex-col gap-1">
          <h2 className="font-heading text-2xl font-semibold tracking-tight">
            {SETTINGS_NAV.find((item) => item.id === section)?.label}
          </h2>
          <p className="text-sm text-muted-foreground">
            Changes are simulated and remain until you reload or leave the
            dashboard.
          </p>
        </div>
        <div className="flex flex-col gap-8">
          {section === "personal" && <SettingsExtra section={section} />}
          <SettingsForm
            groups={groups}
            values={values}
            errors={errors}
            onChange={change}
          />
          {section === "security" ? (
            <SettingsSecurity />
          ) : (
            section !== "personal" && <SettingsExtra section={section} />
          )}
          {groups.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
              <p role="status" className="text-sm text-muted-foreground">
                {message ||
                  (dirty ? "You have unsaved changes." : "No unsaved changes.")}
              </p>
              <div className="flex gap-2">
                <Button variant="outline" disabled={!dirty} onClick={cancel}>
                  Cancel
                </Button>
                <Button disabled={!dirty} onClick={save}>
                  Save changes
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
