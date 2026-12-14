"use client";

import { useState } from "react";
import { Plus, Upload } from "lucide-react";
import { CampaignDetail } from "@/components/dashboard/campaigns/campaign-detail";
import { CampaignDraft } from "@/components/dashboard/campaigns/campaign-draft";
import { CampaignTable } from "@/components/dashboard/campaigns/campaign-table";
import { TablePagination } from "@/components/shared/common/table-pagination";
import { DashboardPageHeader } from "@/components/dashboard/shell/dashboard-page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BASE_30D_SNAPSHOT } from "@/mocks/dashboard-overview-data.mock";
import type { CampaignComparisonRow } from "@/types/dashboard-overview.type";

export function CampaignsWorkspace() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [platform, setPlatform] = useState("All");
  const [selected, setSelected] = useState<CampaignComparisonRow | null>(null);
  const [draftOpen, setDraftOpen] = useState(false);
  const campaigns = BASE_30D_SNAPSHOT.campaigns.filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) &&
      (platform === "All" || item.channelLabel === platform),
  );
  const pageSize = 3;
  const safePage = Math.min(
    page,
    Math.max(1, Math.ceil(campaigns.length / pageSize)),
  );
  const visibleCampaigns = campaigns.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  );
  return (
    <div className="flex min-w-0 flex-col gap-5">
      <DashboardPageHeader
        title="Campaigns"
        description="Understand campaign performance through verified outcomes and contribution profit."
        actions={
          <>
            <Button variant="outline" size="sm" disabled>
              <Upload /> Import report
            </Button>
            <Button size="sm" onClick={() => setDraftOpen(true)}>
              <Plus /> Create draft
            </Button>
          </>
        }
      />
      <p className="text-xs text-muted-foreground">
        Illustrative figures · All platforms · Last 30 days · Report import is
        not available yet
      </p>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Advertising spend", "৳4,14,000"],
          ["Observed contribution", "৳5,25,000"],
          ["Verified attributed revenue", "Evidence unavailable"],
          ["Cost per verified outcome", "Evidence unavailable"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border bg-card p-4">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-3 text-xl font-semibold tabular-nums">{value}</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl border bg-card p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-semibold">Reported and verified ROAS</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              All campaigns; attribution confidence is unknown.
            </p>
          </div>
          <span className="text-xs text-muted-foreground">Last 30 days</span>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {BASE_30D_SNAPSHOT.campaigns.map((campaign) => (
            <div key={campaign.id} className="border-l-2 border-emerald pl-3">
              <p className="truncate text-xs text-muted-foreground">
                {campaign.name}
              </p>
              <p className="mt-2 text-lg font-semibold tabular-nums">
                {campaign.verifiedRoas}{" "}
                <span className="text-xs font-normal text-muted-foreground">
                  verified
                </span>
              </p>
              <p className="text-xs text-muted-foreground">
                {campaign.reportedRoas} reported
              </p>
            </div>
          ))}
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        Search and platform filters apply to the campaign table.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Input
          aria-label="Search campaigns"
          placeholder="Search campaigns"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
          className="sm:max-w-xs"
        />
        <div
          className="flex flex-wrap gap-1"
          role="group"
          aria-label="Filter campaign table by platform"
        >
          {["All", "Meta Ads", "Google Ads", "WhatsApp"].map((item) => (
            <Button
              key={item}
              size="sm"
              variant={platform === item ? "secondary" : "ghost"}
              aria-pressed={platform === item}
              onClick={() => {
                setPlatform(item);
                setPage(1);
              }}
            >
              {item}
            </Button>
          ))}
        </div>
      </div>
      <div className="min-w-0 overflow-hidden rounded-xl border bg-card">
        <CampaignTable campaigns={visibleCampaigns} onSelect={setSelected} />
        <TablePagination
          page={safePage}
          pageSize={pageSize}
          totalCount={campaigns.length}
          itemLabel="campaigns"
          onPageChange={setPage}
        />
      </div>
      <CampaignDetail campaign={selected} onClose={() => setSelected(null)} />
      <CampaignDraft open={draftOpen} onOpenChange={setDraftOpen} />
    </div>
  );
}
