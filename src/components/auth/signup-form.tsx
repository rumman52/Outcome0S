"use client";

import { useActionState, useEffect, useState } from "react";
import { Building2, Loader2, Lock, Mail, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { handleSignupSubmit } from "@/actions/auth.action";
import { AuthModeTabs } from "@/components/auth/auth-mode-tabs";
import { GoogleAuthButton } from "@/components/auth/google-auth-button";
import { FormInput } from "@/components/shared/common/form-input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";

import type { AuthActionState, SignupInputs } from "@/types/auth.type";

const INITIAL_STATE: AuthActionState<SignupInputs> = { success: false };

export function SignupForm() {
  const router = useRouter();
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [state, formAction, isPending] = useActionState(
    handleSignupSubmit,
    INITIAL_STATE,
  );

  useEffect(() => {
    if (state.success && state.redirectTo) {
      router.push(state.redirectTo);
    }
  }, [state, router]);

  return (
    <div className="flex flex-col gap-5">
      <GoogleAuthButton
        label="Sign up with Google"
        disabled={isPending}
        onSuccess={(demoEmail) => {
          router.push(`/verify-email?email=${encodeURIComponent(demoEmail)}`);
        }}
      />

      <FieldSeparator className="**:data-[slot=field-separator-content]:bg-card">
        or continue with email
      </FieldSeparator>

      <AuthModeTabs active="signup" />

      <form action={formAction} noValidate className="flex flex-col gap-5">
        <FieldGroup>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormInput
              id="signup-name"
              name="fullName"
              type="text"
              label="Full name"
              icon={User}
              defaultValue={state.inputs?.fullName}
              placeholder="Tariqul Islam"
              autoComplete="name"
              required
              error={state.errors?.fullName}
              disabled={isPending}
            />

            <FormInput
              id="signup-business"
              name="businessName"
              type="text"
              label="Business name"
              icon={Building2}
              defaultValue={state.inputs?.businessName}
              placeholder="Dhaka Loom Co."
              autoComplete="organization"
              required
              error={state.errors?.businessName}
              disabled={isPending}
            />
          </div>

          <FormInput
            id="signup-email"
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

          <FormInput
            id="signup-password"
            name="password"
            type="password"
            label="Password"
            icon={Lock}
            placeholder="Create a password"
            autoComplete="new-password"
            hint="Use at least 8 characters with one letter and one number."
            required
            error={state.errors?.password}
            disabled={isPending}
          />

          <Field
            data-invalid={state.errors?.acceptedTerms ? "true" : undefined}
          >
            <div className="flex items-start gap-2.5">
              <Checkbox
                id="signup-terms"
                name="acceptedTerms"
                value="on"
                checked={acceptedTerms}
                onCheckedChange={(checked) =>
                  setAcceptedTerms(Boolean(checked))
                }
                aria-invalid={state.errors?.acceptedTerms ? true : undefined}
                aria-describedby={
                  state.errors?.acceptedTerms ? "signup-terms-error" : undefined
                }
                disabled={isPending}
                className="mt-0.5"
              />
              <FieldLabel
                htmlFor="signup-terms"
                className="block cursor-pointer text-xs leading-relaxed font-normal text-muted-foreground"
              >
                I agree to the{" "}
                <Link
                  href="/security"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/security"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </FieldLabel>
            </div>
            {state.errors?.acceptedTerms ? (
              <FieldError id="signup-terms-error">
                {state.errors.acceptedTerms}
              </FieldError>
            ) : null}
          </Field>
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
              <span>Creating account...</span>
            </>
          ) : (
            <span>Create account</span>
          )}
        </Button>
      </form>

      <p className="border-t border-border pt-4 text-center text-sm text-muted-foreground">
        Don&apos;t have an invite?{" "}
        <Link
          href="/request-access"
          className="font-semibold text-emerald underline-offset-4 hover:underline"
        >
          Request access
        </Link>
      </p>
    </div>
  );
}
