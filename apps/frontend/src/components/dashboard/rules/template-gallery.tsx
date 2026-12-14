import { ArrowUpRight, Layers3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RULE_TEMPLATES } from "@/mocks/rules.mock";
import type { TemplateGalleryProps } from "@/types/rules.type";

export function TemplateGallery({ onChoose }: TemplateGalleryProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-mint-soft p-2 text-emerald">
          <Layers3 className="size-4" />
        </div>
        <div>
          <h2 className="font-semibold">Start with a template</h2>
          <p className="text-sm text-muted-foreground">
            A practical starting point for the outcomes you care about.
          </p>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {RULE_TEMPLATES.map((template) => (
          <div
            key={template.id}
            className="flex flex-col rounded-xl border bg-card p-4"
          >
            <span className="text-xs font-semibold tracking-wide text-emerald uppercase">
              {template.outcome}
            </span>
            <h3 className="mt-2 font-semibold">{template.name}</h3>
            <div className="mt-4 flex-1 space-y-3 text-xs leading-relaxed">
              <p>
                <span className="font-semibold text-foreground">Evidence </span>
                <span className="text-muted-foreground">
                  {template.evidence.join(" + ")}
                </span>
              </p>
              <p>
                <span className="font-semibold text-foreground">Reject </span>
                <span className="text-muted-foreground">
                  {template.rejection}
                </span>
              </p>
              <p>
                <span className="font-semibold text-foreground">Result </span>
                <span className="text-muted-foreground">{template.result}</span>
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="mt-4 w-full"
              onClick={() => onChoose(template)}
            >
              Use template <ArrowUpRight />
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}
