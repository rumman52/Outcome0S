"use client";

import { useActionState, useState } from "react";
import { Loader2, Lock, Mail } from "lucide-react";
import Link from "next/link";

import { handleLoginSubmit } from "@/actions/auth.action";
import { AuthModeTabs } from "@/components/auth/auth-mode-tabs";
import { GoogleAuthButton } from "@/components/auth/google-auth-button";
import { WorkspaceSession } from "@/components/auth/workspace-session";
import { FormAlert } from "@/components/shared/common/form-alert";
import { FormInput } from "@/components/shared/common/form-input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { CONNECTION_MODE } from "@/constants/connection.constant";

import type { AuthActionState, LoginInputs } from "@/types/auth.type";

const INITIAL_STATE: AuthActionState<LoginInputs> = { success: false };

export function LoginForm() {
  const [googleMessage, setGoogleMessage] = useState<string | null>(null);
  const [activeFeedback, setActiveFeedback] = useState<"form" | "google">(
    "form",
  );
  const [rememberMe, setRememberMe] = useState(true);
  const [state, formAction, isPending] = useActionState(
    handleLoginSubmit,
    INITIAL_STATE,
  );

  if (CONNECTION_MODE !== "prototype") {
    return <WorkspaceSession action="sign-in" />;
  }

  const errorBanner =
    activeFeedback === "form" &&
    !state.errors &&
    state.message &&
    !state.success
      ? state.message
      : null;
  const successBanner =
    activeFeedback === "google"
      ? googleMessage
      : state.success
        ? state.message
        : null;

  return (
    <div className="flex flex-col gap-5">
      <GoogleAuthButton
        label="Continue with Google"
        disabled={isPending}
        onSuccess={(email) => {
          setActiveFeedback("google");
          setGoogleMessage(`Google sign-in ready for ${email}.`);
        }}
      />

      <FieldSeparator className="**:data-[slot=field-separator-content]:bg-card">
        or continue with email
      </FieldSeparator>

      <AuthModeTabs active="login" />

      <FormAlert
        variant="error"
        message={errorBanner}
        actionLabel="Recover account access"
        actionHref="/auth-error?reason=invalid-credentials"
      />
      <FormAlert
        variant="success"
        message={successBanner}
        actionLabel={successBanner ? "Continue to workspace setup" : undefined}
        actionHref={successBanner ? "/onboarding" : undefined}
      />

      <form
        action={formAction}
        onSubmit={() => {
          setActiveFeedback("form");
          setGoogleMessage(null);
        }}
        noValidate
        className="flex flex-col gap-5"
      >
        <FieldGroup>
          <FormInput
            id="login-email"
            name="email"
            type="email"
            label="Work email"
            icon={Mail}
            defaultValue={state.inputs?.email}
            placeholder="founder@brand.com"
            autoComplete="email"
            required
            error={activeFeedback === "form" ? state.errors?.email : undefined}
            disabled={isPending}
          />

          <FormInput
            id="login-password"
            name="password"
            type="password"
            label="Password"
            icon={Lock}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            error={
              activeFeedback === "form" ? state.errors?.password : undefined
            }
            disabled={isPending}
            rightSlot={
              <Link
                href="/forgot-password"
                className="inline-flex min-h-8 items-center rounded px-1 text-xs font-medium text-emerald transition-colors hover:text-forest hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Forgot password?
              </Link>
            }
          />

          <Field orientation="horizontal">
            <Checkbox
              id="login-remember"
              name="rememberMe"
              checked={rememberMe}
              onCheckedChange={(checked) => setRememberMe(Boolean(checked))}
              disabled={isPending}
            />
            <FieldLabel
              htmlFor="login-remember"
              className="cursor-pointer font-normal text-muted-foreground"
            >
              Keep me signed in
            </FieldLabel>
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
              <span>Signing in...</span>
            </>
          ) : (
            <span>Sign in</span>
          )}
        </Button>
      </form>

      <p className="border-t border-border pt-4 text-center text-sm text-muted-foreground">
        Need early access?{" "}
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
