"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ImportDialogProps } from "@/types/integration.type";

const STEPS = [
  "Report type",
  "Sample file",
  "Preview records",
  "Map columns",
  "Validation",
  "Review issues",
  "Import summary",
];
export function ImportDialog({ open, onClose }: ImportDialogProps) {
  const [step, setStep] = useState(0);
  const [report, setReport] = useState("Orders");
  const [mapping, setMapping] = useState("order_id");
  function close() {
    setStep(0);
    onClose();
  }
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) close();
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Import CSV</DialogTitle>
          <DialogDescription>
            Step {step + 1} of {STEPS.length} · {STEPS[step]}. Explore with
            fictional records; nothing is uploaded or saved.
          </DialogDescription>
        </DialogHeader>
        <div className="min-h-36 rounded-xl border border-border bg-background p-4 text-sm">
          {step === 0 && (
            <div className="flex flex-col gap-3">
              <p>Choose the report you want to explore.</p>
              <Select
                value={report}
                onValueChange={(value) => {
                  if (value) setReport(value);
                }}
              >
                <SelectTrigger aria-label="Report type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Orders">Orders</SelectItem>
                  <SelectItem value="Products">Products</SelectItem>
                  <SelectItem value="Costs">Costs</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
          {step === 1 && (
            <>
              <p className="font-medium">Sample order file selected</p>
              <p className="mt-2 text-muted-foreground">
                A fictional three-row CSV is ready to preview. File uploads are
                unavailable in this prototype.
              </p>
            </>
          )}
          {step === 2 && (
            <>
              <p className="font-medium">Sample records</p>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr>
                      <th className="p-2">order_id</th>
                      <th className="p-2">amount_bdt</th>
                      <th className="p-2">status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-2">ORD-101</td>
                      <td className="p-2">2,400</td>
                      <td className="p-2">Delivered</td>
                    </tr>
                    <tr>
                      <td className="p-2">ORD-101</td>
                      <td className="p-2">2,400</td>
                      <td className="p-2">Delivered</td>
                    </tr>
                    <tr>
                      <td className="p-2">ORD-102</td>
                      <td className="p-2">—</td>
                      <td className="p-2">Pending</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
          {step === 3 && (
            <div className="flex flex-col gap-3">
              <p>Map the order reference to a source column.</p>
              <Select
                value={mapping}
                onValueChange={(value) => {
                  if (value) setMapping(value);
                }}
              >
                <SelectTrigger aria-label="Order reference column">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="order_id">order_id</SelectItem>
                  <SelectItem value="status">status</SelectItem>
                  <SelectItem value="amount_bdt">amount_bdt</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-muted-foreground">
                Amount → amount_bdt · Status → status
              </p>
            </div>
          )}
          {step === 4 && (
            <>
              <p className="font-medium">Validation results</p>
              <p className="mt-2 text-muted-foreground">
                {mapping === "order_id"
                  ? "1 record ready, 2 need review."
                  : "The order reference mapping needs review. Choose order_id to continue."}
              </p>
            </>
          )}
          {step === 5 && (
            <>
              <p className="font-medium">2 records need attention</p>
              <p className="mt-2 text-muted-foreground">
                ORD-101 appears twice. ORD-102 is missing an amount. These
                records would be excluded from the import.
              </p>
            </>
          )}
          {step === 6 && (
            <>
              <p className="font-medium">Ready to review</p>
              <p className="mt-2 text-muted-foreground">
                {report} · 3 records reviewed · 1 ready · 2 excluded. This
                preview does not create an import.
              </p>
            </>
          )}
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={step === 0 ? close : () => setStep(step - 1)}
          >
            {step === 0 ? "Cancel" : "Back"}
          </Button>
          {step < 6 ? (
            <Button
              disabled={step === 4 && mapping !== "order_id"}
              onClick={() => setStep(step + 1)}
            >
              Continue
            </Button>
          ) : (
            <Button onClick={close}>Done</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
