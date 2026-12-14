"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { CampaignDraftProps } from "@/types/campaign.type";

const STEPS = ["Goal and product", "Audience and budget", "Review"];

export function CampaignDraft({ open, onOpenChange }: CampaignDraftProps) {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState("");
  const [product, setProduct] = useState("");
  const [platform, setPlatform] = useState("Meta Ads");
  const [audience, setAudience] = useState("");
  const [budget, setBudget] = useState("");
  const [duration, setDuration] = useState("");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen && saved) {
      setStep(0);
      setGoal("");
      setProduct("");
      setPlatform("Meta Ads");
      setAudience("");
      setBudget("");
      setDuration("");
      setSaved(false);
      setError("");
    }
    onOpenChange(nextOpen);
  }

  function handleContinue() {
    if (step === 0 && (!goal.trim() || !product.trim())) {
      setError("Enter a campaign goal and product.");
      return;
    }
    if (
      step === 1 &&
      (!audience.trim() ||
        !Number.isFinite(Number(budget)) ||
        Number(budget) <= 0 ||
        !Number.isInteger(Number(duration)) ||
        Number(duration) <= 0)
    ) {
      setError(
        "Enter an audience, a positive budget, and a duration in whole days.",
      );
      return;
    }
    setError("");
    if (step < 2) setStep(step + 1);
    else setSaved(true);
  }
  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create campaign draft</DialogTitle>
          <DialogDescription>
            Plan a campaign for review. Nothing will be published.
          </DialogDescription>
        </DialogHeader>
        <p className="text-xs font-medium text-muted-foreground">
          Step {step + 1} of 3 · {STEPS[step]}
        </p>
        {saved ? (
          <div className="rounded-xl bg-muted p-5">
            <p className="font-semibold">Draft ready for review</p>
            <p className="mt-2 text-sm text-muted-foreground">
              This review is available until you close this window. Nothing has
              been published.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {step === 0 && (
              <>
                <label className="flex flex-col gap-2 text-sm font-medium">
                  Campaign goal
                  <Input
                    value={goal}
                    onChange={(event) => setGoal(event.target.value)}
                    placeholder="e.g. Increase verified orders"
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm font-medium">
                  Product
                  <Input
                    value={product}
                    onChange={(event) => setProduct(event.target.value)}
                    placeholder="Product name"
                  />
                </label>
                <div>
                  <p className="mb-2 text-sm font-medium">Target platform</p>
                  <div className="flex gap-2">
                    {["Meta Ads", "Google Ads"].map((item) => (
                      <Button
                        key={item}
                        variant={platform === item ? "default" : "outline"}
                        size="sm"
                        onClick={() => setPlatform(item)}
                      >
                        {item}
                      </Button>
                    ))}
                  </div>
                </div>
              </>
            )}
            {step === 1 && (
              <>
                <label className="flex flex-col gap-2 text-sm font-medium">
                  Audience concept
                  <Input
                    value={audience}
                    onChange={(event) => setAudience(event.target.value)}
                    placeholder="Describe the audience"
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm font-medium">
                  Budget (BDT)
                  <Input
                    type="number"
                    min="0"
                    value={budget}
                    onChange={(event) => setBudget(event.target.value)}
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm font-medium">
                  Duration (days)
                  <Input
                    type="number"
                    min="1"
                    value={duration}
                    onChange={(event) => setDuration(event.target.value)}
                  />
                </label>
              </>
            )}
            {step === 2 && (
              <div className="rounded-xl border p-4 text-sm">
                <p className="font-semibold">{goal || "Untitled campaign"}</p>
                <p className="mt-2 text-muted-foreground">
                  {product || "No product"} · {platform}
                </p>
                <p className="mt-2 text-muted-foreground">
                  {audience || "No audience specified"}
                </p>
                <p className="mt-2">
                  ৳{budget || "0"} over {duration || "0"} days
                </p>
                <p className="mt-4 text-xs text-muted-foreground">
                  Creative preview is unavailable until an asset is added.
                </p>
              </div>
            )}
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <div className="flex justify-between gap-2">
              {step > 0 && (
                <Button variant="outline" onClick={() => setStep(step - 1)}>
                  Back
                </Button>
              )}
              <Button className="ml-auto" onClick={handleContinue}>
                {step < 2 ? "Continue" : "Prepare review"}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
