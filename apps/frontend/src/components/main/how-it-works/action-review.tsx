import { ApprovalQueue } from "@/components/main/how-it-works/approval-queue";
import { DashboardPreviewFrame } from "@/components/shared/common/dashboard-preview-frame";
import { STAGE_COPY } from "@/constants/how-it-works.constant";

export function ActionReview() {
  const { stage6, stage7 } = STAGE_COPY;

  return (
    <section
      aria-labelledby="stage-6-heading"
      className="w-full bg-secondary py-16 lg:py-20"
    >
      <div className="container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
        <div id="stage-6" className="flex flex-col gap-5 lg:col-span-6">
          <div className="flex flex-col gap-2">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
              {stage6.eyebrow}
            </p>
            <h2
              id="stage-6-heading"
              className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
            >
              {stage6.title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {stage6.description}
            </p>
          </div>

          <DashboardPreviewFrame
            src="/images/previews/ai-copilot.png"
            alt="OutcomeOS AI Copilot briefing with cited evidence and human approval gate"
          />
        </div>

        <div id="stage-7" className="flex flex-col gap-5 lg:col-span-6">
          <div className="flex flex-col gap-2">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-widest uppercase text-emerald">
              {stage7.eyebrow}
            </p>
            <h2
              id="stage-7-heading"
              className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:leading-[1.12]"
            >
              {stage7.title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {stage7.description}
            </p>
          </div>

          <ApprovalQueue />
        </div>
      </div>
    </section>
  );
}
