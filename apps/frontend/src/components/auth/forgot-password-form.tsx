"use client";

import { useActionState, useEffect } from "react";
import { ArrowLeft, Loader2, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { handleForgotPasswordSubmit } from "@/actions/auth.action";
import { FormInput } from "@/components/shared/common/form-input";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";

import type { AuthActionState, ForgotPasswordInputs } from "@/types/auth.type";

const INITIAL_STATE: AuthActionState<ForgotPasswordInputs> = { success: false };

export function ForgotPasswordForm() {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    handleForgotPasswordSubmit,
    INITIAL_STATE,
  );

  useEffect(() => {
    if (state.success && state.redirectTo) {
      router.push(state.redirectTo);
    }
  }, [state, router]);

  return (
    <div className="flex flex-col gap-5">
      <form action={formAction} noValidate className="flex flex-col gap-5">
        <FieldGroup>
          <FormInput
            id="forgot-email"
            name="email"
            type="email"
            label="Work email"
            icon={Mail}
            defaultValue={state.inputs?.email}
            placeholder="founder@brand.com"
            autoComplete="email"
            required
            error={state.errors?.email}
            disabled={isPending}
          />
        </FieldGroup>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={isPending}
          aria-busy={isPending}
        >
          {isPending ? (
            <>
              <Loader2
                className="animate-spin"
                data-icon="inline-start"
                aria-hidden="true"
              />
              <span>Sending code...</span>
            </>
          ) : (
            <span>Send 6-digit code</span>
          )}
        </Button>
      </form>

      <div className="border-t border-border pt-4 text-center">
        <Link
          href="/login"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-md px-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
