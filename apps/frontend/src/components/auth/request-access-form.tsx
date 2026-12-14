"use client";

import { useActionState, useEffect, useState } from "react";
import { Building2, Loader2, Mail, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { handleRequestAccessSubmit } from "@/actions/auth.action";
import { FormInput } from "@/components/shared/common/form-input";
import { FormSelect } from "@/components/shared/common/form-select";
import { FormTextarea } from "@/components/shared/common/form-textarea";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import {
  BUSINESS_MODEL_OPTIONS,
  MONTHLY_VOLUME_OPTIONS,
} from "@/constants/auth.constant";

import type { AuthActionState, RequestAccessInputs } from "@/types/auth.type";

const INITIAL_STATE: AuthActionState<RequestAccessInputs> = { success: false };

export function RequestAccessForm() {
  const router = useRouter();
  const [businessType, setBusinessType] = useState("");
  const [monthlyVolume, setMonthlyVolume] = useState("");
  const [state, formAction, isPending] = useActionState(
    handleRequestAccessSubmit,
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
          <div className="grid gap-4 sm:grid-cols-2">
            <FormInput
              id="request-name"
              name="fullName"
              type="text"
              label="Full name"
              icon={User}
              defaultValue={state.inputs?.fullName}
              placeholder="Nusrat Jahan"
              autoComplete="name"
              required
              error={state.errors?.fullName}
              disabled={isPending}
            />

            <FormInput
              id="request-business"
              name="businessName"
              type="text"
              label="Business / Agency"
              icon={Building2}
              defaultValue={state.inputs?.businessName}
              placeholder="Bengal Craft Studio"
              autoComplete="organization"
              required
              error={state.errors?.businessName}
              disabled={isPending}
            />
          </div>

          <FormInput
            id="request-email"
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

          <FormSelect
            id="request-business-type"
            name="businessType"
            label="Business model"
            placeholder="Choose your business model"
            options={BUSINESS_MODEL_OPTIONS}
            value={businessType}
            onValueChange={setBusinessType}
            required
            error={state.errors?.businessType}
            disabled={isPending}
          />

          <FormSelect
            id="request-volume"
            name="monthlyVolume"
            label="Monthly revenue / ad volume (BDT)"
            placeholder="Select monthly BDT range"
            options={MONTHLY_VOLUME_OPTIONS}
            value={monthlyVolume}
            onValueChange={setMonthlyVolume}
            required
            error={state.errors?.monthlyVolume}
            disabled={isPending}
          />

          <FormTextarea
            id="request-notes"
            name="notes"
            label="Couriers or ad channels (optional)"
            rows={3}
            defaultValue={state.inputs?.notes}
            placeholder="e.g., Meta Ads + Steadfast + Pathao + bKash COD"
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
              <span>Submitting request...</span>
            </>
          ) : (
            <span>Request early access</span>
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
