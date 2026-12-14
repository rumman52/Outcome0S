import { AuthShell } from "@/components/auth/auth-shell";

import type { AuthShellProps } from "@/types/auth.type";

export default function AuthLayout({ children }: AuthShellProps) {
  return <AuthShell>{children}</AuthShell>;
}
