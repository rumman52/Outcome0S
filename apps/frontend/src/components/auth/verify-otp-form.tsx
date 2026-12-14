"use client";

import { useActionState, useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { handleVerifyOtpSubmit } from "@/actions/auth.action";
import { OtpInput } from "@/components/auth/otp-input";
import { FormAlert } from "@/components/shared/common/form-alert";
import { Button, LinkButton } from "@/components/ui/button";
import { Field, FieldLegend, FieldSet } from "@/components/ui/field";

import type {
  AuthActionState,
  VerifyOtpFormProps,
  VerifyOtpInputs,
} from "@/types/auth.type";

const INITIAL_STATE: AuthActionState<VerifyOtpInputs> = { success: false };

export function VerifyOtpForm({
  mode,
  defaultEmail = "founder@brand.com",
}: VerifyOtpFormProps) {
  const router = useRouter();
  const [cooldown, setCooldown] = useState(30);
  const [resentNote, setResentNote] = useState(false);

  const [state, formAction, isPending] = useActionState(
    handleVerifyOtpSubmit,
    INITIAL_STATE,
  );

  useEffect(() => {
    if (state.success && state.redirectTo) {
      router.push(state.redirectTo);
    }
  }, [state, router]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  if (state.success && mode === "email-verification") {
    return (
      <div className="flex flex-col gap-5">
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald/30 bg-mint-soft p-4 text-emerald"
        >
          <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold">Email verified</p>
            <p className="text-xs leading-relaxed">
              <span className="break-all font-medium">{defaultEmail}</span> is
              confirmed. Continue to set up your business workspace.
            </p>
          </div>
        </div>

        <LinkButton href="/onboarding" size="lg" className="w-full">
          Continue to workspace setup
        </LinkButton>
      </div>
    );
  }

  const hasOtpRejection = Boolean(
    !state.errors && state.message && !state.success,
  );

  return (
    <div className="flex flex-col gap-5">
      <p className="text-xs text-muted-foreground">
        Code sent to{" "}
        <span className="break-all font-semibold text-foreground">
          {defaultEmail}
        </span>
        .
      </p>

      <FormAlert
        variant="error"
        message={hasOtpRejection ? state.message : null}
        actionLabel={
          mode === "email-verification"
            ? "Return to sign up"
            : "Request a new code"
        }
        actionHref={
          mode === "email-verification"
            ? "/signup"
            : "/auth-error?reason=expired-otp"
        }
      />

      {resentNote ? (
        <p role="status" className="text-xs font-medium text-emerald">
          A new 6-digit code was sent to{" "}
          <span className="break-all">{defaultEmail}</span>.
        </p>
      ) : null}

      <form
        action={formAction}
        onSubmit={() => setResentNote(false)}
        noValidate
        className="flex flex-col gap-5"
      >
        <input type="hidden" name="mode" value={mode} />
        <input type="hidden" name="email" value={defaultEmail} />

        <FieldSet>
          <FieldLegend id="otp-code-legend" variant="label">
            6-digit verification code{" "}
            <span className="text-destructive" aria-hidden="true">
              *
            </span>
          </FieldLegend>
          <Field
            data-invalid={
              state.errors?.otp || hasOtpRejection ? "true" : undefined
            }
          >
            <OtpInput
              id="otp-code"
              name="otp"
              labelledBy="otp-code-legend"
              error={state.errors?.otp}
              hasError={hasOtpRejection}
              disabled={isPending}
            />
          </Field>
        </FieldSet>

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
              <span>Verifying...</span>
            </>
          ) : (
            <span>
              {mode === "forgot-password"
                ? "Verify & continue"
                : "Verify email"}
            </span>
          )}
        </Button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 text-xs">
        <button
          type="button"
          onClick={() => {
            if (cooldown > 0) return;
            setCooldown(30);
            setResentNote(true);
          }}
          disabled={cooldown > 0}
          className="inline-flex min-h-10 cursor-pointer items-center font-semibold text-emerald transition-colors hover:text-forest disabled:cursor-not-allowed disabled:text-muted-foreground"
        >
          {cooldown > 0 ? `Resend code in ${cooldown}s` : "Resend code"}
        </button>

        <Link
          href={mode === "forgot-password" ? "/forgot-password" : "/signup"}
          className="inline-flex min-h-10 items-center gap-1 font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Change email
        </Link>
      </div>
    </div>
  );
}
