"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { isDashboardRouteActive } from "@/lib/dashboard-nav.util";
import { cn } from "@/lib/utils";

import type { SidebarNavGroupProps } from "@/types/dashboard.type";

export function SidebarNavGroup({ group, pathname }: SidebarNavGroupProps) {
  const { isMobile, setOpenMobile } = useSidebar();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    outcomes: true,
  });

  function toggleExpanded(id: string) {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-[0.6875rem] font-semibold tracking-wider text-sage-border/80 uppercase">
        {group.label}
      </SidebarGroupLabel>
      <SidebarMenu className="gap-1 group-data-[collapsible=icon]:items-center">
        {group.items.map((item) => {
          const Icon = item.icon;
          const hasSubItems = Boolean(item.items && item.items.length > 0);
          const isChildActive = Boolean(
            item.items?.some((sub) =>
              isDashboardRouteActive(pathname, sub.href),
            ),
          );
          const isActive =
            isDashboardRouteActive(pathname, item.href, item.matchExact) ||
            isChildActive;
          const isOpen = expandedIds[item.id] ?? isChildActive;

          if (hasSubItems && item.items) {
            return (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton
                  tooltip={item.label}
                  isActive={isActive}
                  onClick={() => toggleExpanded(item.id)}
                  aria-expanded={isOpen}
                  className={cn(
                    "h-10 py-2.5 font-normal text-light/85 data-active:font-normal group-data-[collapsible=icon]:gap-0 hover:bg-forest-surface hover:text-light",
                    isActive &&
                      "bg-forest-elevated text-mint hover:bg-forest-elevated hover:text-mint [&_svg]:text-accent",
                  )}
                >
                  <Icon aria-hidden="true" />
                  <span className="group-data-[collapsible=icon]:hidden">
                    {item.label}
                  </span>
                  <ChevronRight
                    className={cn(
                      "ml-auto transition-transform duration-150 group-data-[collapsible=icon]:hidden",
                      isOpen && "rotate-90",
                    )}
                    aria-hidden="true"
                  />
                </SidebarMenuButton>

                {isOpen ? (
                  <SidebarMenuSub className="gap-1 border-pine/80">
                    {item.items.map((subItem) => {
                      const subActive = isDashboardRouteActive(
                        pathname,
                        subItem.href,
                      );

                      return (
                        <SidebarMenuSubItem key={subItem.id}>
                          <SidebarMenuSubButton
                            isActive={subActive}
                            render={
                              <Link
                                href={subItem.href}
                                onNavigate={() => {
                                  if (isMobile) setOpenMobile(false);
                                }}
                              />
                            }
                            className={cn(
                              "h-9 py-2 font-normal text-sage-border data-active:font-normal hover:bg-forest-surface hover:text-light",
                              subActive && "bg-forest-surface text-mint",
                            )}
                          >
                            <span>{subItem.label}</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      );
                    })}
                  </SidebarMenuSub>
                ) : null}
              </SidebarMenuItem>
            );
          }

          return (
            <SidebarMenuItem key={item.id}>
              <SidebarMenuButton
                tooltip={item.label}
                isActive={isActive}
                render={
                  <Link
                    href={item.href}
                    onNavigate={() => {
                      if (isMobile) setOpenMobile(false);
                    }}
                  />
                }
                className={cn(
                  "h-10 py-2.5 font-normal text-light/85 data-active:font-normal group-data-[collapsible=icon]:gap-0 hover:bg-forest-surface hover:text-light",
                  isActive &&
                    "bg-forest-elevated text-mint hover:bg-forest-elevated hover:text-mint [&_svg]:text-accent",
                )}
              >
                <Icon aria-hidden="true" />
                <span className="group-data-[collapsible=icon]:hidden">
                  {item.label}
                </span>
              </SidebarMenuButton>
              {item.badge ? (
                <SidebarMenuBadge>
                  <Badge
                    variant={item.badge === "Beta" ? "elevated" : "sandbox"}
                    className="h-5 border border-pine px-1.5 text-[0.625rem]"
                  >
                    {item.badge}
                  </Badge>
                </SidebarMenuBadge>
              ) : null}
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
