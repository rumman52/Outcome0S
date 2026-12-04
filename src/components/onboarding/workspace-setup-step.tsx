"use client";

import { FolderKanban, User } from "lucide-react";

import { FormInput } from "@/components/shared/common/form-input";
import { FieldGroup } from "@/components/ui/field";

import type { OnboardingStepProps } from "@/types/onboarding.type";

export function WorkspaceSetupStep({
  data,
  errors,
  onChange,
}: OnboardingStepProps) {
  return (
    <FieldGroup>
      <FormInput
        id="onboarding-workspace-name"
        name="workspaceName"
        label="Workspace name"
        icon={FolderKanban}
        value={data.workspaceName}
        onChange={(e) => onChange("workspaceName", e.target.value)}
        placeholder="e.g., Dhaka Craft Studio"
        required
        error={errors.workspaceName}
      />

      <FormInput
        id="onboarding-owner-name"
        name="ownerName"
        label="Your name"
        icon={User}
        value={data.ownerName}
        onChange={(e) => onChange("ownerName", e.target.value)}
        placeholder="e.g., Nusrat Jahan"
        required
        error={errors.ownerName}
      />
    </FieldGroup>
  );
}
