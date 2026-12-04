"use client";

import { useState } from "react";
import { AlertCircle, Info, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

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
import {
  validateEmail,
  validatePassword,
  validateRequiredText,
} from "@/lib/auth-validation.util";

import type { AuthFormStatus, SignupFieldErrors } from "@/types/auth.type";

export function SignupForm() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<SignupFieldErrors>({});
  const [status, setStatus] = useState<AuthFormStatus>("idle");
  const [bannerError, setBannerError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: SignupFieldErrors = {
      fullName: validateRequiredText(fullName, "Full name"),
      businessName: validateRequiredText(businessName, "Business name"),
      email: validateEmail(email),
      password: validatePassword(password, true),
      acceptedTerms: acceptedTerms
        ? undefined
        : "Confirm you accept the early-access terms to continue.",
    };

    if (
      nextErrors.fullName ||
      nextErrors.businessName ||
      nextErrors.email ||
      nextErrors.password ||
      nextErrors.acceptedTerms
    ) {
      setErrors(nextErrors);
      setStatus("error");
      setBannerError(null);
      return;
    }

    setErrors({});
    setStatus("submitting");
    setBannerError(null);

    window.setTimeout(() => {
      const targetEmail = encodeURIComponent(email.trim());
      router.push(`/verify-email?email=${targetEmail}`);
    }, 550);
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start gap-2.5 rounded-lg border border-border bg-secondary px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
        <Info
          className="mt-0.5 size-4 shrink-0 text-emerald"
          aria-hidden="true"
        />
        <p>
          OutcomeOS is onboarding teams via early access. Creating an account
          here simulates an invited workspace flow—or{" "}
          <Link
            href="/request-access"
            className="font-semibold text-foreground underline underline-offset-4"
          >
            request early access
          </Link>{" "}
          for your team.
        </p>
      </div>

      <GoogleAuthButton
        label="Sign up with Google"
        disabled={status === "submitting"}
        onSuccess={(demoEmail) => {
          router.push(`/verify-email?email=${encodeURIComponent(demoEmail)}`);
        }}
        onError={(message) => {
          setStatus("error");
          setBannerError(message);
        }}
      />

      <FieldSeparator className="**:data-[slot=field-separator-content]:bg-card">
        or continue with email
      </FieldSeparator>

      <AuthModeTabs active="signup" />

      {bannerError ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-status-rejected-bg px-3.5 py-3 text-sm text-status-rejected-fg"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p className="font-medium">{bannerError}</p>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <FieldGroup>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field data-invalid={errors.fullName ? "true" : undefined}>
              <FieldLabel htmlFor="signup-name">Full name</FieldLabel>
              <Input
                id="signup-name"
                name="fullName"
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Tariqul Islam"
                autoComplete="name"
                disabled={status === "submitting"}
                aria-invalid={errors.fullName ? true : undefined}
              />
              {errors.fullName ? (
                <FieldError>{errors.fullName}</FieldError>
              ) : null}
            </Field>

            <Field data-invalid={errors.businessName ? "true" : undefined}>
              <FieldLabel htmlFor="signup-business">Business name</FieldLabel>
              <Input
                id="signup-business"
                name="businessName"
                type="text"
                value={businessName}
                onChange={(event) => setBusinessName(event.target.value)}
                placeholder="Dhaka Loom Co."
                autoComplete="organization"
                disabled={status === "submitting"}
                aria-invalid={errors.businessName ? true : undefined}
              />
              {errors.businessName ? (
                <FieldError>{errors.businessName}</FieldError>
              ) : null}
            </Field>
          </div>

          <Field data-invalid={errors.email ? "true" : undefined}>
            <FieldLabel htmlFor="signup-email">Work email</FieldLabel>
            <Input
              id="signup-email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="founder@brand.com"
              autoComplete="email"
              disabled={status === "submitting"}
              aria-invalid={errors.email ? true : undefined}
            />
            {errors.email ? <FieldError>{errors.email}</FieldError> : null}
          </Field>

          <PasswordInput
            id="signup-password"
            name="password"
            label="Password"
            value={password}
            onChange={setPassword}
            placeholder="Create a password"
            autoComplete="new-password"
            hint="Use at least 8 characters with one letter and one number."
            error={errors.password}
            disabled={status === "submitting"}
          />

          <Field data-invalid={errors.acceptedTerms ? "true" : undefined}>
            <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
              <Checkbox
                checked={acceptedTerms}
                onCheckedChange={(checked) =>
                  setAcceptedTerms(Boolean(checked))
                }
                disabled={status === "submitting"}
                className="mt-0.5"
              />
              <span>
                I understand this is a static frontend prototype and no live
                workspace account or billing is created.
              </span>
            </label>
            {errors.acceptedTerms ? (
              <FieldError>{errors.acceptedTerms}</FieldError>
            ) : null}
          </Field>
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
              <span>Preparing verification...</span>
            </>
          ) : (
            <span>Continue to email verification</span>
          )}
        </Button>
      </form>

      <p className="border-t border-border pt-4 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-foreground underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
