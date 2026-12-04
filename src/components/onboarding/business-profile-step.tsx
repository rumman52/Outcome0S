"use client";

import { Building2, MapPin } from "lucide-react";

import { FormInput } from "@/components/shared/common/form-input";
import { FormSelect } from "@/components/shared/common/form-select";
import { FormTextarea } from "@/components/shared/common/form-textarea";
import { FieldGroup } from "@/components/ui/field";
import {
  SALES_CHANNEL_OPTIONS,
  TEAM_SIZE_OPTIONS,
} from "@/constants/onboarding-options.constant";

import type { OnboardingStepProps } from "@/types/onboarding.type";

export function BusinessProfileStep({
  data,
  errors,
  onChange,
}: OnboardingStepProps) {
  return (
    <FieldGroup>
      <FormInput
        id="onboarding-business-name"
        name="businessName"
        label="Business or store name"
        icon={Building2}
        value={data.businessName}
        onChange={(e) => onChange("businessName", e.target.value)}
        placeholder="e.g., Aroha Fashion House"
        required
        error={errors.businessName}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <FormSelect
          id="onboarding-team-size"
          name="teamSize"
          label="Team size"
          placeholder="Select team size"
          options={TEAM_SIZE_OPTIONS}
          value={data.teamSize}
          onValueChange={(value) => onChange("teamSize", value)}
          required
          error={errors.teamSize}
        />

        <FormInput
          id="onboarding-location"
          name="location"
          label="City & country"
          icon={MapPin}
          value={data.location}
          onChange={(e) => onChange("location", e.target.value)}
          placeholder="e.g., Dhaka, Bangladesh"
        />
      </div>

      <FormSelect
        id="onboarding-sales-channel"
        name="salesChannel"
        label="How do most customers buy from you?"
        placeholder="Select primary sales channel"
        options={SALES_CHANNEL_OPTIONS}
        value={data.salesChannel}
        onValueChange={(value) => onChange("salesChannel", value)}
        required
        error={errors.salesChannel}
      />

      <FormTextarea
        id="onboarding-business-notes"
        name="businessNotes"
        label="What do you sell? (Optional)"
        value={data.businessNotes}
        onChange={(e) => onChange("businessNotes", e.target.value)}
        placeholder="e.g., Women's ethnic wear and festive accessories via Facebook Live and COD."
        rows={2}
        hint="Helps tailor demo examples and outcome labels to your products."
      />
    </FieldGroup>
  );
}
