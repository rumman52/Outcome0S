import type { StatusIllustrationProps } from "@/types/status.type";

export function StatusIllustration({ variant }: StatusIllustrationProps) {
  const isNotFound = variant === "not-found";

  return (
    <div className="flex items-center justify-center gap-3 select-none sm:gap-5">
      <span className="font-heading text-[5.5rem] leading-none font-bold tracking-[-0.06em] text-light tabular-nums sm:text-[7.5rem]">
        {isNotFound ? "4" : "5"}
      </span>

      <svg
        viewBox="0 0 120 120"
        className="size-24 shrink-0 sm:size-32"
        aria-hidden="true"
      >
        <circle
          cx="60"
          cy="60"
          r="52"
          className={
            isNotFound
              ? "fill-forest-surface stroke-mint"
              : "fill-forest-surface stroke-accent"
          }
          strokeWidth="5"
          strokeDasharray="14 6"
          strokeLinecap="round"
        />
        <circle cx="60" cy="60" r="42" className="fill-forest-elevated" />

        {isNotFound ? (
          <>
            <path
              d="M39 45 L49 55 M49 45 L39 55"
              className="stroke-mint"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M71 45 L81 55 M81 45 L71 55"
              className="stroke-mint"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M40 80 Q60 67 80 78"
              fill="none"
              className="stroke-light"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M66 75 Q70 87 74 76"
              fill="none"
              className="stroke-accent"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <path
              d="M38 49 Q44 41 50 49"
              fill="none"
              className="stroke-accent"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M70 49 Q76 41 82 49"
              fill="none"
              className="stroke-accent"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M39 78 Q46 71 53 78 T67 78 T81 78"
              fill="none"
              className="stroke-light"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>

      <span className="font-heading text-[5.5rem] leading-none font-bold tracking-[-0.06em] text-light tabular-nums sm:text-[7.5rem]">
        {isNotFound ? "4" : "0"}
      </span>
    </div>
  );
}

