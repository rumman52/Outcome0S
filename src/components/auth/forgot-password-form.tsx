"use client";

import { useState } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { validateEmail } from "@/lib/auth-validation.util";

import type { AuthFormStatus } from "@/types/auth.type";

export function ForgotPasswordForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [status, setStatus] = useState<AuthFormStatus>("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const error = validateEmail(email);
    if (error) {
      setEmailError(error);
      setStatus("error");
      return;
    }

    setEmailError(undefined);
    setStatus("submitting");

    window.setTimeout(() => {
      router.push(
        `/forgot-password/verify?email=${encodeURIComponent(email.trim())}`,
      );
    }, 500);
  }

  return (
    <div className="flex flex-col gap-5">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <FieldGroup>
          <Field data-invalid={emailError ? "true" : undefined}>
            <FieldLabel htmlFor="forgot-email">Work email</FieldLabel>
            <Input
              id="forgot-email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="founder@brand.com"
              autoComplete="email"
              disabled={status === "submitting"}
              aria-invalid={emailError ? true : undefined}
              aria-describedby={emailError ? "forgot-email-error" : undefined}
            />
            {emailError ? (
              <FieldError id="forgot-email-error">{emailError}</FieldError>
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
              <span>Sending verification code...</span>
            </>
          ) : (
            <span>Send 6-digit code</span>
          )}
        </Button>
      </form>

      <div className="border-t border-border pt-4 text-center">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
