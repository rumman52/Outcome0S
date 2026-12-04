"use client";

import { Fragment, useState } from "react";
import { Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { NotificationsMenu } from "@/components/dashboard/shell/notifications-menu";
import { UserMenu } from "@/components/dashboard/shell/user-menu";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { getDashboardBreadcrumbs } from "@/lib/dashboard-nav.util";
import {
  DEMO_DASHBOARD_USER,
  DEMO_NOTIFICATIONS,
} from "@/mocks/dashboard-shell.mock";

import type {
  DashboardHeaderProps,
  DashboardNotification,
} from "@/types/dashboard.type";

export function DashboardHeader({ onOpenCommand }: DashboardHeaderProps) {
  const pathname = usePathname();
  const breadcrumbs = getDashboardBreadcrumbs(pathname);
  const [notifications, setNotifications] =
    useState<readonly DashboardNotification[]>(DEMO_NOTIFICATIONS);

  function handleMarkAllRead() {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  }

  function handleMarkRead(id: string) {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item)),
    );
  }

  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-card/95 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex min-w-0 items-center gap-2.5">
        <SidebarTrigger className="text-ink md:hidden" />
        <Separator
          orientation="vertical"
          className="h-4 data-[orientation=vertical]:self-center md:hidden"
        />

        <Breadcrumb className="min-w-0">
          <BreadcrumbList className="flex-nowrap">
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;

              return (
                <Fragment key={`${crumb.label}-${index}`}>
                  <BreadcrumbItem className="truncate">
                    {isLast || !crumb.href ? (
                      <BreadcrumbPage className="truncate font-medium text-ink">
                        {crumb.label}
                      </BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink
                        render={<Link href={crumb.href} />}
                        className="hidden truncate text-muted-foreground sm:inline-flex"
                      >
                        {crumb.label}
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                  {!isLast ? (
                    <BreadcrumbSeparator className="hidden sm:inline-flex" />
                  ) : null}
                </Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Badge
          variant="neutral"
          className="hidden font-mono text-[0.6875rem] tabular-nums md:inline-flex"
        >
          Demo Data · BDT
        </Badge>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onOpenCommand}
          aria-label="Open command search"
          className="h-8 gap-2 border-border bg-background px-2.5 text-xs font-normal text-muted-foreground hover:text-ink"
        >
          <Search className="size-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Search workspace...</span>
          <kbd className="hidden rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[0.625rem] text-ink lg:inline-block">
            ⌘K
          </kbd>
        </Button>

        <NotificationsMenu
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          onMarkRead={handleMarkRead}
        />

        <UserMenu user={DEMO_DASHBOARD_USER} />
      </div>
    </header>
  );
}
