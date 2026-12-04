"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  BUSINESS_MODEL_OPTIONS,
  MONTHLY_VOLUME_OPTIONS,
} from "@/constants/auth.constant";
import {
  validateEmail,
  validateRequiredText,
} from "@/lib/auth-validation.util";

import type {
  AuthFormStatus,
  RequestAccessFieldErrors,
} from "@/types/auth.type";

export function RequestAccessForm() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [monthlyVolume, setMonthlyVolume] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<RequestAccessFieldErrors>({});
  const [status, setStatus] = useState<AuthFormStatus>("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: RequestAccessFieldErrors = {
      fullName: validateRequiredText(fullName, "Full name"),
      businessName: validateRequiredText(businessName, "Business name"),
      email: validateEmail(email),
      businessType: businessType ? undefined : "Select your business model.",
      monthlyVolume: monthlyVolume
        ? undefined
        : "Select your monthly order or ad volume.",
    };

    if (
      nextErrors.fullName ||
      nextErrors.businessName ||
      nextErrors.email ||
      nextErrors.businessType ||
      nextErrors.monthlyVolume
    ) {
      setErrors(nextErrors);
      setStatus("error");
      return;
    }

    setErrors({});
    setStatus("submitting");

    window.setTimeout(() => {
      const params = new URLSearchParams({
        email: email.trim(),
        business: businessName.trim(),
        model: businessType,
      });
      router.push(`/request-received?${params.toString()}`);
    }, 550);
  }

  return (
    <div className="flex flex-col gap-5">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <FieldGroup>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field data-invalid={errors.fullName ? "true" : undefined}>
              <FieldLabel htmlFor="request-name">Full name</FieldLabel>
              <Input
                id="request-name"
                name="fullName"
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Nusrat Jahan"
                autoComplete="name"
                disabled={status === "submitting"}
                aria-invalid={errors.fullName ? true : undefined}
              />
              {errors.fullName ? (
                <FieldError>{errors.fullName}</FieldError>
              ) : null}
            </Field>

            <Field data-invalid={errors.businessName ? "true" : undefined}>
              <FieldLabel htmlFor="request-business">
                Business / Agency
              </FieldLabel>
              <Input
                id="request-business"
                name="businessName"
                type="text"
                value={businessName}
                onChange={(event) => setBusinessName(event.target.value)}
                placeholder="Bengal Craft Studio"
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
            <FieldLabel htmlFor="request-email">Work email</FieldLabel>
            <Input
              id="request-email"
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

          <Field data-invalid={errors.businessType ? "true" : undefined}>
            <FieldLabel htmlFor="request-business-type">
              Business model
            </FieldLabel>
            <Select
              value={businessType}
              onValueChange={(value) => setBusinessType(value ?? "")}
              disabled={status === "submitting"}
            >
              <SelectTrigger
                id="request-business-type"
                aria-invalid={errors.businessType ? true : undefined}
              >
                <SelectValue placeholder="Choose your business model" />
              </SelectTrigger>
              <SelectContent>
                {BUSINESS_MODEL_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.businessType ? (
              <FieldError>{errors.businessType}</FieldError>
            ) : null}
          </Field>

          <Field data-invalid={errors.monthlyVolume ? "true" : undefined}>
            <FieldLabel htmlFor="request-volume">
              Monthly revenue / ad volume (BDT)
            </FieldLabel>
            <Select
              value={monthlyVolume}
              onValueChange={(value) => setMonthlyVolume(value ?? "")}
              disabled={status === "submitting"}
            >
              <SelectTrigger
                id="request-volume"
                aria-invalid={errors.monthlyVolume ? true : undefined}
              >
                <SelectValue placeholder="Select monthly BDT range" />
              </SelectTrigger>
              <SelectContent>
                {MONTHLY_VOLUME_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.monthlyVolume ? (
              <FieldError>{errors.monthlyVolume}</FieldError>
            ) : null}
          </Field>

          <Field>
            <FieldLabel htmlFor="request-notes">
              Couriers or ad channels (optional)
            </FieldLabel>
            <Textarea
              id="request-notes"
              name="notes"
              rows={3}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="e.g., Meta Ads + Steadfast + Pathao + bKash COD"
              disabled={status === "submitting"}
            />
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
              <span>Submitting request...</span>
            </>
          ) : (
            <span>Request early access</span>
          )}
        </Button>
      </form>

      <p className="border-t border-border pt-4 text-center text-sm text-muted-foreground">
        Already have an invited workspace?{" "}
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
