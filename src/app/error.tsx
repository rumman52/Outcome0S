"use client";

import { useEffect } from "react";

import { StatusScreen } from "@/components/shared/common/status-screen";

type GlobalErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalErrorPage({
  error,
  reset,
}: GlobalErrorPageProps) {
  useEffect(() => {
    console.error("OutcomeOS route error:", error);
  }, [error]);

  return (
    <StatusScreen
      variant="error"
      eyebrow="Unexpected Error"
      title="Something went wrong"
      description="An unexpected error interrupted rendering. Retry loading this page or return home."
      primaryLabel="Try again"
      onPrimaryClick={reset}
      secondaryLabel="Go to home"
      secondaryHref="/"
    />
  );
}
