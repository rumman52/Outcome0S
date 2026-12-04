import Image from "next/image";

import { cn } from "@/lib/utils";

type DashboardPreviewFrameProps = {
  src: string;
  alt: string;
  tone?: "light" | "dark";
  priority?: boolean;
  className?: string;
};

export function DashboardPreviewFrame({
  src,
  alt,
  tone = "light",
  priority = false,
  className,
}: DashboardPreviewFrameProps) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl border shadow-lg",
        tone === "dark"
          ? "border-pine bg-forest-surface"
          : "border-border bg-card",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-1.5 border-b px-3.5 py-2",
          tone === "dark"
            ? "border-pine bg-forest-elevated/80"
            : "border-border bg-secondary/60",
        )}
      >
        <span className="size-2.5 rounded-full bg-destructive/70" />
        <span className="size-2.5 rounded-full bg-amber-400/80" />
        <span className="size-2.5 rounded-full bg-green/80" />
        <span
          className={cn(
            "ml-2 font-mono text-[0.6875rem]",
            tone === "dark" ? "text-sage-border" : "text-muted-foreground",
          )}
        >
          outcomeos.app
        </span>
      </div>
      <Image
        src={src}
        alt={alt}
        width={1440}
        height={900}
        priority={priority}
        className="h-auto w-full object-cover"
      />
    </figure>
  );
}
