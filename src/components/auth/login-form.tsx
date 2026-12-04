"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";

import { AuthModeTabs } from "@/components/auth/auth-mode-tabs";
import { GoogleAuthButton } from "@/components/auth/google-auth-button";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { validateEmail, validatePassword } from "@/lib/auth-validation.util";

import type { AuthFormStatus, LoginFieldErrors } from "@/types/auth.type";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState<LoginFieldErrors>({});
  const [status, setStatus] = useState<AuthFormStatus>("idle");
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: LoginFieldErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    };

    if (nextErrors.email || nextErrors.password) {
      setErrors(nextErrors);
      setStatus("error");
      setBannerMessage(null);
      return;
    }

    setErrors({});
    setStatus("submitting");
    setBannerMessage(null);

    window.setTimeout(() => {
      if (email.trim().toLowerCase() === "error@outcomeos.app") {
        setStatus("error");
        setBannerMessage(
          "We couldn't verify those credentials in this demo. Try another email or reset your password.",
        );
        return;
      }

      setStatus("success");
      setBannerMessage(
        `Simulated sign-in ready for ${email.trim()}. Workspace dashboard routes are scheduled next.`,
      );
    }, 550);
  }

  return (
    <div className="flex flex-col gap-5">
      <GoogleAuthButton
        label="Continue with Google"
        disabled={status === "submitting"}
        onSuccess={(demoEmail) => {
          setErrors({});
          setStatus("success");
          setBannerMessage(
            `Simulated Google sign-in completed for ${demoEmail}.`,
          );
        }}
        onError={(message) => {
          setStatus("error");
          setBannerMessage(message);
        }}
      />

      <FieldSeparator className="**:data-[slot=field-separator-content]:bg-card">
        or continue with email
      </FieldSeparator>

      <AuthModeTabs active="login" />

      {bannerMessage && status === "error" ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-status-rejected-bg px-3.5 py-3 text-sm text-status-rejected-fg"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <p className="font-medium">{bannerMessage}</p>
            <Link
              href="/auth-error?reason=invalid-credentials"
              className="text-xs font-semibold underline underline-offset-4"
            >
              View sign-in error recovery
            </Link>
          </div>
        </div>
      ) : null}

      {bannerMessage && status === "success" ? (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-lg border border-emerald/30 bg-mint-soft px-3.5 py-3 text-sm text-emerald"
        >
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p className="font-medium">{bannerMessage}</p>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <FieldGroup>
          <Field data-invalid={errors.email ? "true" : undefined}>
            <FieldLabel htmlFor="login-email">Work email</FieldLabel>
            <Input
              id="login-email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="founder@brand.com"
              autoComplete="email"
              disabled={status === "submitting"}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? "login-email-error" : undefined}
            />
            {errors.email ? (
              <FieldError id="login-email-error">{errors.email}</FieldError>
            ) : null}
          </Field>

          <PasswordInput
            id="login-password"
            name="password"
            label="Password"
            value={password}
            onChange={setPassword}
            autoComplete="current-password"
            error={errors.password}
            disabled={status === "submitting"}
            rightSlot={
              <Link
                href="/forgot-password"
                className="text-xs font-medium text-emerald transition-colors hover:text-forest hover:underline"
              >
                Forgot password?
              </Link>
            }
          />

          <div className="flex items-center justify-between gap-3">
            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-muted-foreground">
              <Checkbox
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(Boolean(checked))}
                disabled={status === "submitting"}
              />
              <span>Keep me signed in on this device</span>
            </label>
          </div>
        </FieldGroup>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span>Signing in...</span>
            </>
          ) : (
            <span>Sign in to workspace</span>
          )}
        </Button>
      </form>

      <div className="flex flex-col gap-2 border-t border-border pt-4 text-center text-sm text-muted-foreground">
        <p>
          Have an early-access invite?{" "}
          <Link
            href="/signup"
            className="font-semibold text-foreground underline-offset-4 hover:underline"
          >
            Create account
          </Link>
        </p>
        <p>
          New to OutcomeOS?{" "}
          <Link
            href="/request-access"
            className="font-semibold text-emerald underline-offset-4 hover:underline"
          >
            Request early access
          </Link>
        </p>
      </div>
    </div>
  );
}
