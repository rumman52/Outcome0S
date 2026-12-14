"use client";

import { useEffect, useState } from "react";

import type { HeroHeadlineProps } from "@/types/home.type";

const INITIAL_PAUSE_MS = 1600;
const HOLD_DURATION_MS = 2000;
const TYPE_SPEED_MS = 45;
const DELETE_SPEED_MS = 28;
const SWITCH_PAUSE_MS = 180;

export function HeroHeadline({
  primary,
  accentPrefix,
  phrases,
}: HeroHeadlineProps) {
  const fallback = phrases[0] ?? "";
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState(fallback);
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (phrases.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (!hasStarted) {
      const startTimer = window.setTimeout(() => {
        setHasStarted(true);
        setIsDeleting(true);
      }, INITIAL_PAUSE_MS);
      return () => window.clearTimeout(startTimer);
    }

    const currentPhrase = phrases[phraseIndex] ?? fallback;

    if (!isDeleting && text === currentPhrase) {
      const holdTimer = window.setTimeout(() => {
        setIsDeleting(true);
      }, HOLD_DURATION_MS);
      return () => window.clearTimeout(holdTimer);
    }

    if (isDeleting && text.length === 0) {
      const pauseTimer = window.setTimeout(() => {
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        setIsDeleting(false);
      }, SWITCH_PAUSE_MS);
      return () => window.clearTimeout(pauseTimer);
    }

    const delay = isDeleting ? DELETE_SPEED_MS : TYPE_SPEED_MS;
    const stepTimer = window.setTimeout(() => {
      if (isDeleting) {
        setText((prev) => prev.slice(0, -1));
      } else {
        setText(currentPhrase.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(stepTimer);
  }, [fallback, hasStarted, isDeleting, phraseIndex, phrases, text]);

  return (
    <h1
      id="hero-heading"
      className="font-heading text-[clamp(1.5rem,5.2vw,4.25rem)] leading-[1.1] font-semibold tracking-[-0.04em]"
    >
      <span className="block whitespace-nowrap text-light">{primary}</span>
      <span className="sr-only">
        {accentPrefix}
        {fallback}
      </span>
      <span className="block whitespace-nowrap text-mint" aria-hidden="true">
        {accentPrefix}
        {text}
        <span className="ml-0.5 inline-block h-[0.82em] w-[0.055em] translate-y-[0.07em] animate-[pulse_1s_steps(2,start)_infinite] bg-lime align-baseline" />
      </span>
    </h1>
  );
}
