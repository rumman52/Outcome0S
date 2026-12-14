import { StatusScreen } from "@/components/shared/common/status-screen";

export default function NotFoundPage() {
  return (
    <StatusScreen
      variant="not-found"
      eyebrow="Page Not Found"
      title="We couldn't find that page"
      description="The route you requested doesn't exist, moved, or is still being rolled out."
      primaryLabel="Back to dashboard"
      primaryHref="/dashboard"
      secondaryLabel="Go to home"
      secondaryHref="/"
    />
  );
}
