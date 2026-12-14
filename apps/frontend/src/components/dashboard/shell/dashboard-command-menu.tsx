"use client";

import { useEffect } from "react";
import { Building2, Compass, LogOut, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { CONNECTION_MODE } from "@/constants/connection.constant";
import { sandboxSession } from "@/lib/workspace-api";
import { DASHBOARD_NAV_GROUPS } from "@/constants/dashboard-nav.constant";

import type { DashboardCommandMenuProps } from "@/types/dashboard.type";

export function DashboardCommandMenu({
  open,
  onOpenChange,
  workspaces,
  onSelectWorkspace,
}: DashboardCommandMenuProps) {
  const router = useRouter();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  if (CONNECTION_MODE !== "prototype") workspaces = [];

  function navigateTo(href: string) {
    onOpenChange(false);
    if (href === "/login" && CONNECTION_MODE === "workspace") {
      window.alert("Use your organization's identity provider to sign out.");
      return;
    }
    if (href === "/login" && CONNECTION_MODE === "sandbox") {
      void sandboxSession("sign-out").catch(() => {
        window.alert("Unable to sign out. Check the connection and retry.");
      });
      return;
    }
    router.push(href);
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="OutcomeOS Command Search"
      description="Jump to a dashboard section, switch workspace, or open setup."
    >
      <Command>
        <CommandInput placeholder="Jump to outcomes, campaigns, workspaces..." />
        <CommandList>
          <CommandEmpty>No matching pages or workspaces found.</CommandEmpty>

          {DASHBOARD_NAV_GROUPS.map((group) => (
            <CommandGroup key={group.id} heading={group.label}>
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <CommandItem
                    key={item.id}
                    value={`${group.label} ${item.label}`}
                    onSelect={() => navigateTo(item.href)}
                  >
                    <Icon aria-hidden="true" />
                    <span>{item.label}</span>
                    {item.badge ? (
                      <CommandShortcut>{item.badge}</CommandShortcut>
                    ) : null}
                  </CommandItem>
                );
              })}
            </CommandGroup>
          ))}

          <CommandSeparator />

          <CommandGroup heading="Switch Workspace">
            {workspaces.map((workspace) => (
              <CommandItem
                key={workspace.id}
                value={`workspace ${workspace.name} ${workspace.industry}`}
                onSelect={() => {
                  onSelectWorkspace(workspace);
                  onOpenChange(false);
                }}
              >
                <Building2 aria-hidden="true" />
                <span>{workspace.name}</span>
                <CommandShortcut>{workspace.currency}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Quick Links">
            <CommandItem onSelect={() => navigateTo("/onboarding")}>
              <Sparkles aria-hidden="true" />
              <span>Launch workspace onboarding</span>
            </CommandItem>
            <CommandItem onSelect={() => navigateTo("/how-it-works")}>
              <Compass aria-hidden="true" />
              <span>View public product walkthrough</span>
            </CommandItem>
            <CommandItem onSelect={() => navigateTo("/login")}>
              <LogOut aria-hidden="true" />
              <span>Sign out to login</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
