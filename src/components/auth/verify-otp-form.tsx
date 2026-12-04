"use client";

import { useEffect, useState } from "react";
import { AlertCircle, ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { OtpInput } from "@/components/auth/otp-input";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { AUTH_DEMO_OTP, AUTH_ERROR_OTP } from "@/constants/auth.constant";
import { validateOtp } from "@/lib/auth-validation.util";

import type { AuthFormStatus, VerifyOtpFormProps } from "@/types/auth.type";

export function VerifyOtpForm({
  mode,
  defaultEmail = "founder@brand.com",
}: VerifyOtpFormProps) {
  const router = useRouter();
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState<string | undefined>(undefined);
  const [status, setStatus] = useState<AuthFormStatus>("idle");
  const [bannerError, setBannerError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(30);
  const [resentNote, setResentNote] = useState(false);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const error = validateOtp(otp, 6);
    if (error) {
      setOtpError(error);
      setStatus("error");
      return;
    }

    setOtpError(undefined);
    setBannerError(null);
    setStatus("submitting");

    window.setTimeout(() => {
      if (otp === AUTH_ERROR_OTP) {
        setStatus("error");
        setBannerError(
          "That verification code has expired or does not match. Try 123456 for the demo flow.",
        );
        return;
      }

      if (mode === "forgot-password") {
        router.push(
          `/reset-password?email=${encodeURIComponent(defaultEmail)}`,
        );
        return;
      }

      setStatus("success");
    }, 550);
  }

  function handleResend() {
    if (cooldown > 0) return;
    setCooldown(30);
    setResentNote(true);
    setBannerError(null);
  }

  if (status === "success" && mode === "email-verification") {
    return (
      <div className="flex flex-col gap-5">
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald/30 bg-mint-soft p-4 text-emerald"
        >
          <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold">Email verified (Prototype)</p>
            <p className="text-xs leading-relaxed">
              {defaultEmail} is confirmed in this static demo. Sign in to
              continue when workspace routes are enabled.
            </p>
          </div>
        </div>

        <Button size="lg" className="w-full" render={<Link href="/login" />}>
          Continue to sign in
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-lg border border-border bg-secondary px-3.5 py-2.5 text-xs text-muted-foreground">
        Sent to{" "}
        <span className="font-semibold text-foreground">{defaultEmail}</span>.
        Demo code:{" "}
        <span className="font-mono font-semibold text-emerald">
          {AUTH_DEMO_OTP}
        </span>{" "}
        (or <span className="font-mono font-semibold">{AUTH_ERROR_OTP}</span> to
        test error).
      </div>

      {bannerError ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-status-rejected-bg px-3.5 py-3 text-sm text-status-rejected-fg"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <p className="font-medium">{bannerError}</p>
            <Link
              href="/auth-error?reason=expired-otp"
              className="text-xs font-semibold underline underline-offset-4"
            >
              View expired code recovery
            </Link>
          </div>
        </div>
      ) : null}

      {resentNote ? (
        <p role="status" className="text-xs font-medium text-emerald">
          A new simulated 6-digit code was sent to {defaultEmail}.
        </p>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <Field data-invalid={otpError ? "true" : undefined}>
          <FieldLabel htmlFor="otp-code">6-digit verification code</FieldLabel>
          <OtpInput
            id="otp-code"
            value={otp}
            onChange={(next) => {
              setOtp(next);
              if (otpError) setOtpError(undefined);
            }}
            error={otpError}
            disabled={status === "submitting"}
          />
        </Field>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span>Verifying code...</span>
            </>
          ) : (
            <span>
              {mode === "forgot-password"
                ? "Verify & continue"
                : "Verify email address"}
            </span>
          )}
        </Button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs">
        <button
          type="button"
          onClick={handleResend}
          disabled={cooldown > 0}
          className="font-semibold text-emerald transition-colors hover:text-forest disabled:cursor-not-allowed disabled:text-muted-foreground"
        >
          {cooldown > 0
            ? `Resend code in ${cooldown}s`
            : "Resend verification code"}
        </button>

        <Link
          href={mode === "forgot-password" ? "/forgot-password" : "/signup"}
          className="inline-flex items-center gap-1 font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Change email
        </Link>
      </div>
    </div>
  );
}
