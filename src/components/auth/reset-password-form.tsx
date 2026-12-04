"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2, Lock } from "lucide-react";
import Link from "next/link";

import { handleResetPasswordSubmit } from "@/actions/auth.action";
import { FormInput } from "@/components/shared/common/form-input";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";

import type { AuthActionState, ResetPasswordInputs } from "@/types/auth.type";

const INITIAL_STATE: AuthActionState<ResetPasswordInputs> = { success: false };

export function ResetPasswordForm() {
  const [state, formAction, isPending] = useActionState(
    handleResetPasswordSubmit,
    INITIAL_STATE,
  );

  if (state.success) {
    return (
      <div className="flex flex-col gap-5">
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald/30 bg-mint-soft p-4 text-emerald"
        >
          <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold">Password updated</p>
            <p className="text-xs leading-relaxed">
              Your new password is saved. Return to sign in with your updated
              credentials.
            </p>
          </div>
        </div>

        <Button size="lg" className="w-full" render={<Link href="/login" />}>
          Return to sign in
        </Button>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="flex flex-col gap-5">
      <FieldGroup>
        <FormInput
          id="reset-password"
          name="password"
          type="password"
          label="New password"
          icon={Lock}
          placeholder="Create a new password"
          autoComplete="new-password"
          hint="Use at least 8 characters with one letter and one number."
          required
          error={state.errors?.password}
          disabled={isPending}
        />

        <FormInput
          id="reset-confirm-password"
          name="confirmPassword"
          type="password"
          label="Confirm new password"
          icon={Lock}
          placeholder="Re-enter your new password"
          autoComplete="new-password"
          required
          error={state.errors?.confirmPassword}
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
            <span>Updating password...</span>
          </>
        ) : (
          <span>Save new password</span>
        )}
      </Button>
    </form>
  );
}
