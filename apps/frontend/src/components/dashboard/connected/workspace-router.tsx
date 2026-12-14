"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

import { WorkspaceView } from "@/components/dashboard/connected/workspace-view";
import { Button } from "@/components/ui/button";
import { CONNECTION_MODE } from "@/constants/connection.constant";
import type { RootLayoutProps } from "@/types/layout.type";

const routes =
  CONNECTION_MODE === "workspace"
    ? ["/dashboard", "/dashboard/rules", "/dashboard/integrations"]
    : [
        "/dashboard",
        "/dashboard/analytics",
        "/dashboard/campaigns",
        "/dashboard/inbox",
        "/dashboard/copilot",
        "/dashboard/rules",
        "/dashboard/orders",
        "/dashboard/outcomes",
      ];

export function WorkspaceRouter({ children }: RootLayoutProps) {
  const path = usePathname();
  const [preview, setPreview] = useState("");
  const connected = routes.includes(path);
  const sample = preview === path || !connected;
  return (
    <>
      {sample ? (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-secondary px-4 py-2 text-xs sm:px-6">
          <span>Sample data only. Changes here stay in this preview.</span>
          {connected ? (
            <Button size="xs" onClick={() => setPreview("")}>
              Return to API data
            </Button>
          ) : null}
        </div>
      ) : null}
      {sample ? (
        children
      ) : (
        <>
          <WorkspaceView key={path} path={path} />
          <div className="px-4 pb-4 text-center">
            <Button size="sm" variant="link" onClick={() => setPreview(path)}>
              View sample layout
            </Button>
          </div>
        </>
      )}
    </>
  );
}
