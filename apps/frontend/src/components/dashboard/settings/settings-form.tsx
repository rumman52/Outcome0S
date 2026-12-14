import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import type { SettingsFormProps } from "@/types/settings.type";

export function SettingsForm({
  groups,
  values,
  errors,
  onChange,
}: SettingsFormProps) {
  return (
    <div className="flex flex-col gap-8">
      {groups.map((group) => (
        <section key={group.title} className="flex flex-col gap-5">
          <div>
            <h2 className="text-lg font-semibold text-ink">{group.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {group.description}
            </p>
          </div>
          <Separator />
          <FieldGroup>
            {group.fields.map((field) => (
              <Field
                key={field.key}
                data-invalid={Boolean(errors[field.key])}
                className={
                  field.kind === "switch"
                    ? "flex-row items-center justify-between gap-6"
                    : "max-w-xl"
                }
              >
                <div className="flex flex-col gap-1">
                  <FieldLabel htmlFor={field.key}>{field.label}</FieldLabel>
                  {field.description && (
                    <FieldDescription>{field.description}</FieldDescription>
                  )}
                </div>
                {field.kind === "switch" ? (
                  <Switch
                    id={field.key}
                    checked={Boolean(values[field.key])}
                    onCheckedChange={(checked) => onChange(field.key, checked)}
                  />
                ) : field.kind === "select" ? (
                  <Select
                    disabled={field.disabled}
                    value={String(values[field.key])}
                    onValueChange={(value) => {
                      if (value) onChange(field.key, value);
                    }}
                  >
                    <SelectTrigger id={field.key}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {field.options?.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    id={field.key}
                    type={field.kind}
                    min={field.kind === "number" ? 0 : undefined}
                    value={String(values[field.key])}
                    aria-invalid={Boolean(errors[field.key])}
                    aria-describedby={
                      errors[field.key] ? `${field.key}-error` : undefined
                    }
                    onChange={(event) =>
                      onChange(field.key, event.target.value)
                    }
                  />
                )}
                {errors[field.key] && (
                  <p
                    id={`${field.key}-error`}
                    className="text-sm text-destructive"
                  >
                    {errors[field.key]}
                  </p>
                )}
              </Field>
            ))}
          </FieldGroup>
        </section>
      ))}
    </div>
  );
}
