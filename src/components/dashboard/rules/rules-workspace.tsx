"use client";

import { useState } from "react";
import { FilePlus2, ListChecks, Plus } from "lucide-react";
import { ContractDetail } from "@/components/dashboard/rules/contract-detail";
import { ContractList } from "@/components/dashboard/rules/contract-list";
import { RulesSummary } from "@/components/dashboard/rules/rules-summary";
import { RuleBuilder } from "@/components/dashboard/rules/rule-builder";
import { TemplateGallery } from "@/components/dashboard/rules/template-gallery";
import { DashboardPageHeader } from "@/components/dashboard/shell/dashboard-page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  INITIAL_CONTRACTS,
  INITIAL_RULES,
  RULE_TEMPLATES,
} from "@/mocks/rules.mock";
import type { Contract, Rule, RuleTemplate } from "@/types/rules.type";

export function RulesWorkspace() {
  const [contracts, setContracts] = useState(INITIAL_CONTRACTS);
  const [rules, setRules] = useState(INITIAL_RULES);
  const [selected, setSelected] = useState<Contract | null>(null);
  const [template, setTemplate] = useState<RuleTemplate | null>(null);
  const [newContract, setNewContract] = useState(false);
  const [contractName, setContractName] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [notice, setNotice] = useState("");
  const filteredContracts = contracts.filter(
    (item) =>
      (status === "All statuses" || item.status === status) &&
      `${item.name} ${item.owner} ${item.outcome}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const filteredRules = rules.filter(
    (item) =>
      (status === "All statuses" || item.status === status) &&
      `${item.name} ${item.template.outcome}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  function saveRule(rule: Rule) {
    setRules((items) => [rule, ...items]);
    setTemplate(null);
    setNotice(
      `“${rule.name}” added as ${rule.status.toLowerCase()} for this session.`,
    );
  }
  function saveContract() {
    if (!contractName.trim()) return;
    setContracts((items) => [
      {
        id: `contract-${Date.now()}`,
        name: contractName.trim(),
        owner: "Workspace owner",
        version: "v1.0",
        outcome: "Not set",
        effective: "Not set",
        status: "Draft",
      },
      ...items,
    ]);
    setNotice(`“${contractName.trim()}” added as a draft for this session.`);
    setContractName("");
    setNewContract(false);
  }
  return (
    <div className="space-y-7">
      <DashboardPageHeader
        eyebrow="Operations & proof"
        title="Contracts & Rules"
        description="Define the evidence and terms behind every verified outcome."
        actions={
          <>
            <Button variant="outline" onClick={() => setNewContract(true)}>
              <FilePlus2 /> New contract
            </Button>
            <Button onClick={() => setTemplate(RULE_TEMPLATES[0])}>
              <Plus /> Create rule
            </Button>
          </>
        }
      />
      <div className="rounded-lg border bg-mint-soft/60 px-4 py-3 text-sm text-foreground">
        Demo workspace · Contracts, terms and approvals are illustrative.
        Changes are temporary.
      </div>
      {notice && (
        <p role="status" className="rounded-lg bg-mint-soft px-4 py-3 text-sm">
          {notice}
        </p>
      )}
      <RulesSummary contracts={contracts} rules={rules} />
      <section className="rounded-xl border bg-card">
        <Tabs defaultValue="contracts">
          <div className="flex flex-col gap-4 border-b p-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-semibold">Your workspace</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Manage your agreements and verification standards.
              </p>
            </div>
            <TabsList>
              <TabsTrigger value="contracts" className="text-xs">
                Contracts
              </TabsTrigger>
              <TabsTrigger value="rules" className="text-xs">
                Verification rules
              </TabsTrigger>
            </TabsList>
          </div>
          <div className="flex flex-col gap-2 border-b p-4 sm:flex-row">
            <Input
              aria-label="Search contracts and rules"
              placeholder="Search contracts or rules..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="sm:max-w-xs"
            />
            <Select
              value={status}
              onValueChange={(value) => {
                if (value) setStatus(value);
              }}
            >
              <SelectTrigger aria-label="Filter by status" className="sm:w-44">
                <SelectValue>{status}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {["All statuses", "Active", "Draft", "Pending approval"].map(
                  (item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ),
                )}
              </SelectContent>
            </Select>
          </div>
          <TabsContent value="contracts">
            <ContractList
              contracts={filteredContracts}
              onSelect={setSelected}
            />
          </TabsContent>
          <TabsContent value="rules">
            <div className="divide-y">
              {filteredRules.length ? (
                filteredRules.map((rule) => (
                  <div
                    key={rule.id}
                    className="flex flex-wrap items-center justify-between gap-3 p-4"
                  >
                    <div>
                      <p className="flex items-center gap-2 text-sm font-semibold xl:text-xs">
                        <ListChecks className="size-4 text-emerald" />
                        {rule.name}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {rule.template.outcome} · {rule.operator} conditions ·{" "}
                        {rule.window}
                      </p>
                    </div>
                    <Badge
                      variant={
                        rule.status === "Active"
                          ? "verified"
                          : rule.status === "Pending approval"
                            ? "pending"
                            : "secondary"
                      }
                    >
                      {rule.status}
                    </Badge>
                  </div>
                ))
              ) : (
                <p className="p-8 text-center text-sm text-muted-foreground">
                  No rules match your filters.
                </p>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </section>
      <TemplateGallery onChoose={setTemplate} />
      <ContractDetail contract={selected} onClose={() => setSelected(null)} />
      {template && (
        <RuleBuilder
          key={template.id}
          template={template}
          open
          onClose={() => setTemplate(null)}
          onSave={saveRule}
        />
      )}
      <Sheet open={newContract} onOpenChange={setNewContract}>
        <SheetContent className="overflow-x-hidden overflow-y-auto overscroll-contain data-[side=right]:w-full sm:data-[side=right]:w-[min(100%,28rem)] sm:data-[side=right]:max-w-none">
          <SheetHeader className="shrink-0 pr-14">
            <SheetTitle>New contract draft</SheetTitle>
            <SheetDescription>
              Create an illustrative draft to organize proposed terms. No
              agreement is executed.
            </SheetDescription>
          </SheetHeader>
          <div className="space-y-4 px-4">
            <div className="space-y-2">
              <Label htmlFor="contract-name">Contract name</Label>
              <Input
                id="contract-name"
                value={contractName}
                onChange={(event) => setContractName(event.target.value)}
                placeholder="e.g. Commerce outcome agreement"
              />
            </div>
            <Button onClick={saveContract} disabled={!contractName.trim()}>
              Create draft
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
