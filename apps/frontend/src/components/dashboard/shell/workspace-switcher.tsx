"use client";

import { Check, ChevronsUpDown, Plus } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { CONNECTION_MODE } from "@/constants/connection.constant";

import type { WorkspaceSwitcherProps } from "@/types/dashboard.type";

export function WorkspaceSwitcher({
  workspaces,
  activeWorkspace,
  onSelectWorkspace,
}: WorkspaceSwitcherProps) {
  const { isMobile } = useSidebar();

  if (CONNECTION_MODE !== "prototype") {
    return (
      <Badge
        variant="elevated"
        className="group-data-[collapsible=icon]:hidden"
      >
        {CONNECTION_MODE === "sandbox" ? "Local sandbox" : "Managed workspace"}
      </Badge>
    );
  }

  return (
    <SidebarMenu className="group-data-[collapsible=icon]:items-center">
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                tooltip={activeWorkspace.name}
                className="border border-pine bg-forest-surface/80 text-light group-data-[collapsible=icon]:gap-0 hover:bg-forest-elevated hover:text-light data-open:bg-forest-elevated data-open:text-light"
              />
            }
          >
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-mint text-xs font-semibold text-forest">
              {activeWorkspace.initials}
            </div>
            <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
              <span className="truncate font-semibold text-light">
                {activeWorkspace.name}
              </span>
              <span className="truncate text-xs text-sage-border">
                {activeWorkspace.planLabel} · {activeWorkspace.currency}
              </span>
            </div>
            <ChevronsUpDown
              className="ml-auto size-4 text-sage-border group-data-[collapsible=icon]:hidden"
              aria-hidden="true"
            />
          </DropdownMenuTrigger>

          <DropdownMenuContent
            className="min-w-64"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={6}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
              {workspaces.map((workspace) => {
                const isSelected = workspace.id === activeWorkspace.id;

                return (
                  <DropdownMenuItem
                    key={workspace.id}
                    onClick={() => onSelectWorkspace(workspace)}
                    className="gap-2.5 py-2"
                  >
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-forest text-[0.6875rem] font-semibold text-mint">
                      {workspace.initials}
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate font-medium text-ink">
                        {workspace.name}
                      </span>
                      <span className="truncate text-xs text-muted-foreground">
                        {workspace.industry}
                      </span>
                    </div>
                    <Badge variant="neutral" className="text-[0.625rem]">
                      {workspace.currency}
                    </Badge>
                    {isSelected ? (
                      <Check
                        className="size-4 shrink-0 text-emerald"
                        aria-hidden="true"
                      />
                    ) : null}
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuGroup>
              <DropdownMenuItem
                render={<Link href="/onboarding" />}
                className="gap-2.5 py-2"
              >
                <div className="flex size-7 shrink-0 items-center justify-center rounded-md border border-dashed border-border bg-background">
                  <Plus className="size-3.5 text-ink" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="font-medium text-ink">New workspace</span>
                  <span className="text-xs text-muted-foreground">
                    Launch onboarding setup
                  </span>
                </div>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
