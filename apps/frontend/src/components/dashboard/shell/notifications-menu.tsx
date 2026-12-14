"use client";

import { Bell, CheckCheck } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CONNECTION_MODE } from "@/constants/connection.constant";
import { cn } from "@/lib/utils";

import type { NotificationsMenuProps } from "@/types/dashboard.type";

const CATEGORY_BADGE_MAP = {
  verified: { label: "Verified", variant: "verified" as const },
  alert: { label: "Conflict", variant: "pending" as const },
  copilot: { label: "Copilot", variant: "neutral" as const },
};

export function NotificationsMenu({
  notifications,
  onMarkAllRead,
  onMarkRead,
}: NotificationsMenuProps) {
  if (CONNECTION_MODE !== "prototype") return null;

  const unreadCount = notifications.filter((item) => !item.read).length;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={
              unreadCount > 0
                ? `Notifications (${unreadCount} unread)`
                : "Notifications"
            }
            className="relative text-muted-foreground hover:text-ink"
          />
        }
      >
        <Bell className="size-4" aria-hidden="true" />
        {unreadCount > 0 ? (
          <span
            className="absolute top-1.5 right-1.5 size-2 rounded-full bg-green ring-2 ring-card"
            aria-hidden="true"
          />
        ) : null}
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-80 sm:w-96">
        <div className="flex items-center justify-between px-2.5 py-1.5">
          <span className="text-xs font-semibold text-ink">Notifications</span>
          {unreadCount > 0 ? (
            <button
              type="button"
              onClick={onMarkAllRead}
              className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-medium text-emerald transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <CheckCheck className="size-3.5" aria-hidden="true" />
              Mark all read
            </button>
          ) : null}
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          {notifications.length === 0 ? (
            <div className="px-3 py-6 text-center text-xs text-muted-foreground">
              All verification alerts are up to date.
            </div>
          ) : (
            notifications.map((item) => {
              const badge = CATEGORY_BADGE_MAP[item.category];

              return (
                <DropdownMenuItem
                  key={item.id}
                  render={<Link href={item.href} />}
                  onClick={() => onMarkRead(item.id)}
                  className={cn(
                    "flex flex-col items-start gap-1.5 rounded-lg p-2.5",
                    !item.read && "bg-secondary/50",
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      {!item.read ? (
                        <span
                          className="size-1.5 shrink-0 rounded-full bg-emerald"
                          aria-hidden="true"
                        />
                      ) : null}
                      <span className="text-xs font-semibold text-ink">
                        {item.title}
                      </span>
                    </div>
                    <Badge
                      variant={badge.variant}
                      className="h-4 px-1.5 text-[0.625rem]"
                    >
                      {badge.label}
                    </Badge>
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                  <span className="text-[0.6875rem] text-muted-foreground tabular-nums">
                    {item.timestamp}
                  </span>
                </DropdownMenuItem>
              );
            })
          )}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
