"use client";

import { useState } from "react";
import { Check, CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";

import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import {
  validateConfirmPassword,
  validatePassword,
} from "@/lib/auth-validation.util";
import { cn } from "@/lib/utils";

import type {
  AuthFormStatus,
  ResetPasswordFieldErrors,
} from "@/types/auth.type";

export function ResetPasswordForm() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<ResetPasswordFieldErrors>({});
  const [status, setStatus] = useState<AuthFormStatus>("idle");

  const rules = [
    { label: "At least 8 characters", met: password.length >= 8 },
    { label: "Includes a letter", met: /[A-Za-z]/.test(password) },
    { label: "Includes a number", met: /\d/.test(password) },
  ];

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: ResetPasswordFieldErrors = {
      password: validatePassword(password, true),
      confirmPassword: validateConfirmPassword(password, confirmPassword),
    };

    if (nextErrors.password || nextErrors.confirmPassword) {
      setErrors(nextErrors);
      setStatus("error");
      return;
    }

    setErrors({});
    setStatus("submitting");

    window.setTimeout(() => {
      setStatus("success");
    }, 550);
  }

  if (status === "success") {
    return (
      <div className="flex flex-col gap-5">
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald/30 bg-mint-soft p-4 text-emerald"
        >
          <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold">
              Password updated (Prototype)
            </p>
            <p className="text-xs leading-relaxed">
              Your password reset flow is complete in this static preview. You
              can now return to sign in.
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
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <FieldGroup>
        <PasswordInput
          id="reset-password"
          name="password"
          label="New password"
          value={password}
          onChange={setPassword}
          placeholder="Create a new password"
          autoComplete="new-password"
          error={errors.password}
          disabled={status === "submitting"}
        />

        <ul
          aria-label="Password requirements"
          className="grid gap-1.5 rounded-lg border border-border bg-secondary/60 px-3.5 py-2.5 text-xs"
        >
          {rules.map((rule) => (
            <li
              key={rule.label}
              className={cn(
                "flex items-center gap-2 transition-colors",
                rule.met ? "font-medium text-emerald" : "text-muted-foreground",
              )}
            >
              <Check
                className={cn(
                  "size-3.5 shrink-0",
                  rule.met ? "opacity-100" : "opacity-35",
                )}
                aria-hidden="true"
              />
              <span>{rule.label}</span>
            </li>
          ))}
        </ul>

        <PasswordInput
          id="reset-confirm-password"
          name="confirmPassword"
          label="Confirm new password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          placeholder="Re-enter your new password"
          autoComplete="new-password"
          error={errors.confirmPassword}
          disabled={status === "submitting"}
        />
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
            <span>Updating password...</span>
          </>
        ) : (
          <span>Save new password</span>
        )}
      </Button>
    </form>
  );
}
