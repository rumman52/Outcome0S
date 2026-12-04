import Link from "next/link";

import { cn } from "@/lib/utils";

import type { AuthModeTabsProps } from "@/types/auth.type";

export function AuthModeTabs({ active }: AuthModeTabsProps) {
  return (
    <nav
      aria-label="Authentication mode"
      className="grid grid-cols-2 rounded-lg bg-muted p-1 text-sm"
    >
      <Link
        href="/login"
        aria-current={active === "login" ? "page" : undefined}
        className={cn(
          "rounded-md py-1.5 text-center font-medium transition-colors",
          active === "login"
            ? "bg-card text-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        Login
      </Link>
      <Link
        href="/signup"
        aria-current={active === "signup" ? "page" : undefined}
        className={cn(
          "rounded-md py-1.5 text-center font-medium transition-colors",
          active === "signup"
            ? "bg-card text-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        Sign Up
      </Link>
    </nav>
  );
}
