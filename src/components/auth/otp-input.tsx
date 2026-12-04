"use client";

import { useRef } from "react";

import { FieldError } from "@/components/ui/field";
import { cn } from "@/lib/utils";

import type { OtpInputProps } from "@/types/auth.type";

export function OtpInput({
  id,
  value,
  onChange,
  length = 6,
  error,
  disabled = false,
}: OtpInputProps) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length }, (_, index) => value[index] ?? "");

  function focusIndex(index: number) {
    const target = inputRefs.current[index];
    if (target) {
      target.focus();
      target.select();
    }
  }

  function handleDigitChange(index: number, raw: string) {
    const cleaned = raw.replace(/\D/g, "");
    if (!cleaned) {
      const next = digits.map((char, idx) => (idx === index ? "" : char));
      onChange(next.join(""));
      return;
    }

    if (cleaned.length > 1) {
      const pasted = cleaned.slice(0, length).split("");
      const next = digits.map((char, idx) => pasted[idx] ?? char);
      onChange(next.join(""));
      const nextFocus = Math.min(cleaned.length, length - 1);
      focusIndex(nextFocus);
      return;
    }

    const next = digits.map((char, idx) => (idx === index ? cleaned : char));
    onChange(next.join(""));
    if (index < length - 1) {
      focusIndex(index + 1);
    }
  }

  function handleKeyDown(
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) {
    if (event.key === "Backspace") {
      if (digits[index]) {
        const next = digits.map((char, idx) => (idx === index ? "" : char));
        onChange(next.join(""));
      } else if (index > 0) {
        focusIndex(index - 1);
      }
      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusIndex(index - 1);
    } else if (event.key === "ArrowRight" && index < length - 1) {
      event.preventDefault();
      focusIndex(index + 1);
    }
  }

  function handlePaste(event: React.ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);
    if (!pasted) return;
    onChange(pasted);
    focusIndex(Math.min(pasted.length, length - 1));
  }

  return (
    <div className="flex flex-col gap-2">
      <div
        id={id}
        role="group"
        aria-label={`${length}-digit verification code`}
        className="grid grid-cols-6 gap-2 sm:gap-2.5"
      >
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(element) => {
              inputRefs.current[index] = element;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={1}
            value={digit}
            disabled={disabled}
            aria-label={`Digit ${index + 1} of ${length}`}
            aria-invalid={error ? true : undefined}
            onChange={(event) => handleDigitChange(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={handlePaste}
            className={cn(
              "h-12 w-full rounded-lg border border-input bg-card text-center font-mono text-lg font-semibold tabular-nums text-foreground transition-colors outline-none focus-visible:border-ring disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60 aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive sm:h-13",
            )}
          />
        ))}
      </div>
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
    </div>
  );
}
