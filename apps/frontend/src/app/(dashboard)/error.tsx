"use client";

import { useEffect } from "react";

import { StatusScreen } from "@/components/shared/common/status-screen";

type DashboardErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function DashboardErrorPage({
  error,
  reset,
}: DashboardErrorPageProps) {
  useEffect(() => {
    console.error("Dashboard route error:", error);
  }, [error]);

  return (
    <StatusScreen
      variant="error"
      eyebrow="Workspace Error"
      title="Unable to render this view"
      description="Retry loading this workspace section or return to the dashboard overview."
      primaryLabel="Try again"
      onPrimaryClick={reset}
      secondaryLabel="Dashboard overview"
      secondaryHref="/dashboard"
      showBrand={false}
      fullViewport={false}
    />
  );
}
