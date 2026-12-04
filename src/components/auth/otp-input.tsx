"use client";

import { useRef, useState } from "react";

import { FieldError } from "@/components/ui/field";

import type { OtpInputProps } from "@/types/auth.type";

const OTP_LENGTH = 6;

export function OtpInput({
  id,
  name = "otp",
  labelledBy,
  error,
  hasError = false,
  disabled = false,
}: OtpInputProps) {
  const [digits, setDigits] = useState<string[]>(
    Array.from({ length: OTP_LENGTH }, () => ""),
  );
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const isInvalid = Boolean(error) || hasError;
  const errorId = `${id}-error`;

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
      setDigits((prev) => prev.map((char, idx) => (idx === index ? "" : char)));
      return;
    }

    if (cleaned.length > 1) {
      const pasted = cleaned.slice(0, OTP_LENGTH).split("");
      setDigits((prev) => prev.map((char, idx) => pasted[idx] ?? char));
      focusIndex(Math.min(cleaned.length, OTP_LENGTH - 1));
      return;
    }

    setDigits((prev) =>
      prev.map((char, idx) => (idx === index ? cleaned : char)),
    );
    if (index < OTP_LENGTH - 1) {
      focusIndex(index + 1);
    }
  }

  function handleKeyDown(
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) {
    if (event.key === "Backspace") {
      if (digits[index]) {
        setDigits((prev) =>
          prev.map((char, idx) => (idx === index ? "" : char)),
        );
      } else if (index > 0) {
        focusIndex(index - 1);
      }
      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusIndex(index - 1);
    } else if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      event.preventDefault();
      focusIndex(index + 1);
    }
  }

  function handlePaste(event: React.ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);
    if (!pasted) return;
    setDigits(
      Array.from({ length: OTP_LENGTH }, (_, idx) => pasted[idx] ?? ""),
    );
    focusIndex(Math.min(pasted.length, OTP_LENGTH - 1));
  }

  return (
    <div className="flex flex-col gap-2">
      <input type="hidden" name={name} value={digits.join("")} />
      <div
        id={id}
        role="group"
        aria-labelledby={labelledBy}
        aria-label={labelledBy ? undefined : `${OTP_LENGTH}-digit code`}
        className="grid grid-cols-6 gap-1.5 sm:gap-2.5"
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
            value={digit}
            disabled={disabled}
            aria-label={`Digit ${index + 1} of ${OTP_LENGTH}`}
            aria-invalid={isInvalid ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            onChange={(event) => handleDigitChange(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={handlePaste}
            className="h-12 w-full rounded-lg border border-input bg-card text-center font-mono text-lg font-semibold tabular-nums text-foreground transition-colors outline-none focus-visible:border-ring disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60 aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive sm:h-13"
          />
        ))}
      </div>
      {error ? <FieldError id={errorId}>{error}</FieldError> : null}
    </div>
  );
}
