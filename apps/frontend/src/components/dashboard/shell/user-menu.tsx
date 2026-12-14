"use client";

import { Compass, LogOut, Settings, Sparkles } from "lucide-react";
import Link from "next/link";

import { WorkspaceSession } from "@/components/auth/workspace-session";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CONNECTION_MODE } from "@/constants/connection.constant";

import type { UserMenuProps } from "@/types/dashboard.type";

export function UserMenu({ user }: UserMenuProps) {
  if (CONNECTION_MODE !== "prototype") {
    return <WorkspaceSession action="sign-out" />;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-label={`Account menu for ${user.name}`}
            className="h-9 gap-2 rounded-full px-1.5 hover:bg-secondary"
          />
        }
      >
        <Avatar size="sm">
          <AvatarFallback className="bg-forest text-[0.6875rem] font-semibold text-mint">
            {user.initials}
          </AvatarFallback>
        </Avatar>
        <span className="hidden text-xs font-medium text-ink md:inline">
          {user.name}
        </span>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col gap-0.5 py-2">
            <span className="text-sm font-semibold text-ink">{user.name}</span>
            <span className="text-xs font-normal text-muted-foreground">
              {user.email}
            </span>
            <span className="mt-0.5 text-[0.6875rem] font-medium text-emerald">
              {user.role}
            </span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem render={<Link href="/dashboard/settings" />}>
            <Settings className="size-4" aria-hidden="true" />
            <span>Workspace settings</span>
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href="/onboarding" />}>
            <Sparkles className="size-4" aria-hidden="true" />
            <span>Workspace setup</span>
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href="/platform" />}>
            <Compass className="size-4" aria-hidden="true" />
            <span>Public site</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem
            variant="destructive"
            render={<Link href="/login" />}
          >
            <LogOut className="size-4" aria-hidden="true" />
            <span>Sign out</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
