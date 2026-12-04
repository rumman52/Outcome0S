import { cn } from "@/lib/utils";

import type { DashboardContentProps } from "@/types/dashboard.type";

export function DashboardContent({
  children,
  className,
}: DashboardContentProps) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full min-w-0 max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8",
        className,
      )}
    >
      {children}
    </div>
  );
}
