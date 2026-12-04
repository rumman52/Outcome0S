import { Badge } from "@/components/ui/badge";

import type { AuthHeaderProps } from "@/types/auth.type";

export function AuthHeader({ title, description, badge }: AuthHeaderProps) {
  return (
    <div className="flex flex-col gap-2">
      {badge ? (
        <Badge variant="verified" className="w-fit">
          {badge}
        </Badge>
      ) : null}
      <h1 className="font-heading text-[1.75rem] leading-[1.18] font-semibold tracking-[-0.03em] text-foreground sm:text-[2rem]">
        {title}
      </h1>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
