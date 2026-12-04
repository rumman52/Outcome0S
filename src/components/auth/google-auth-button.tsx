"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import type { GoogleAuthButtonProps } from "@/types/auth.type";

export function GoogleAuthButton({
  label,
  onSuccess,
  onError,
  disabled = false,
}: GoogleAuthButtonProps) {
  const [isPending, setIsPending] = useState(false);

  function handleSimulatedGoogleAuth() {
    if (isPending || disabled) return;
    setIsPending(true);

    // Simulated client-side Google OAuth preview (no real OAuth or session).
    window.setTimeout(() => {
      setIsPending(false);
      if (onSuccess) {
        onSuccess("demo.merchant@outcomeos.app");
      } else if (onError) {
        onError("Google sign-in is simulated in this static prototype.");
      }
    }, 650);
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className="w-full bg-card"
      disabled={disabled || isPending}
      onClick={handleSimulatedGoogleAuth}
    >
      {isPending ? (
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0">
          <path
            fill="#4285F4"
            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.09.73-2.49 1.16-4.22 1.16-3.24 0-5.99-2.19-6.97-5.13H1.02v3.14C3.05 21.2 7.23 24 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.03 14.02c-.25-.73-.39-1.52-.39-2.32 0-.8.14-1.59.39-2.32V6.24H1.02A11.98 11.98 0 0 0 0 11.7c0 1.93.46 3.76 1.02 5.46l4.01-3.14Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.07 1.19 15.3 0 12 0 7.23 0 3.05 2.8 1.02 6.86l4.01 3.14c.98-2.94 3.73-5.25 6.97-5.25Z"
          />
        </svg>
      )}
      <span>{isPending ? "Connecting Google..." : label}</span>
    </Button>
  );
}
