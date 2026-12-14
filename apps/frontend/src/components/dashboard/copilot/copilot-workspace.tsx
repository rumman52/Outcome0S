"use client";

import { useState } from "react";

import { CopilotComposer } from "@/components/dashboard/copilot/copilot-composer";
import { CopilotEvidencePanel } from "@/components/dashboard/copilot/copilot-evidence-panel";
import { CopilotHistorySidebar } from "@/components/dashboard/copilot/copilot-history-sidebar";
import { CopilotThreadPanel } from "@/components/dashboard/copilot/copilot-thread-panel";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { COPILOT_PROMPT_PRESETS } from "@/constants/copilot.constant";
import {
  buildSimulatedCopilotReply,
  collectThreadCitations,
  createBlankCopilotThread,
  getLatestActionDraft,
} from "@/lib/copilot.util";
import { INITIAL_COPILOT_THREADS } from "@/mocks/copilot.mock";
import type {
  CopilotDraftStatus,
  CopilotNextAction,
  CopilotThread,
} from "@/types/copilot.type";

export function CopilotWorkspace() {
  const [threads, setThreads] = useState<readonly CopilotThread[]>(
    INITIAL_COPILOT_THREADS,
  );
  const [activeThreadId, setActiveThreadId] = useState<string>(
    INITIAL_COPILOT_THREADS[0].id,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [promptInput, setPromptInput] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [citationByThread, setCitationByThread] = useState<
    Record<string, string | null>
  >({
    [INITIAL_COPILOT_THREADS[0].id]: "cit-sf-884",
  });
  const [mobileHistoryOpen, setMobileHistoryOpen] = useState(false);
  const [mobileEvidenceOpen, setMobileEvidenceOpen] = useState(false);

  const activeThread =
    threads.find((thread) => thread.id === activeThreadId) ?? threads[0];
  const activeCitations = collectThreadCitations(activeThread);
  const selectedCitationId = citationByThread[activeThread.id] ?? null;
  function selectCitation(id: string | null) {
    setCitationByThread((current) => ({ ...current, [activeThread.id]: id }));
  }
  const activeDraft = getLatestActionDraft(activeThread);

  function handleSelectThread(threadId: string) {
    setActiveThreadId(threadId);
    const nextThread = threads.find((item) => item.id === threadId);
    const firstCitation = nextThread
      ? (collectThreadCitations(nextThread)[0]?.id ?? null)
      : null;
    setCitationByThread((current) => ({
      ...current,
      [threadId]: current[threadId] ?? firstCitation,
    }));
    setMobileHistoryOpen(false);
  }

  function handleNewBriefing() {
    const freshThread = createBlankCopilotThread();
    setThreads((prev) => [freshThread, ...prev]);
    setActiveThreadId(freshThread.id);
    setMobileHistoryOpen(false);
  }

  function handleSubmitPrompt(overridePrompt?: string) {
    const query = (overridePrompt ?? promptInput).trim();
    if (!query || isAnalyzing) return;

    const userMsg = {
      id: `msg-user-${Date.now()}`,
      role: "user" as const,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      content: query,
    };

    const targetThreadId = activeThread.id;
    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === targetThreadId
          ? {
              ...thread,
              title:
                thread.messages.length <= 1 ? query.slice(0, 48) : thread.title,
              updatedAt: "Just now",
              messages: [...thread.messages, userMsg],
            }
          : thread,
      ),
    );
    if (!overridePrompt) setPromptInput("");
    setIsAnalyzing(true);

    window.setTimeout(() => {
      const reply = buildSimulatedCopilotReply(query);
      setThreads((prev) =>
        prev.map((thread) =>
          thread.id === targetThreadId
            ? {
                ...thread,
                updatedAt: "Just now",
                messages: [...thread.messages, reply],
              }
            : thread,
        ),
      );
      if (reply.citations && reply.citations.length > 0) {
        const citationId = reply.citations[0].id;
        setCitationByThread((current) => ({
          ...current,
          [targetThreadId]: citationId,
        }));
      }
      setIsAnalyzing(false);
    }, 450);
  }

  function handleUpdateDraftStatus(
    draftId: string,
    status: CopilotDraftStatus,
  ) {
    setThreads((prev) =>
      prev.map((thread) => {
        if (thread.id !== activeThread.id) return thread;
        return {
          ...thread,
          status: status === "approved" ? "reviewed" : thread.status,
          messages: thread.messages.map((msg) =>
            msg.actionDraft && msg.actionDraft.id === draftId
              ? { ...msg, actionDraft: { ...msg.actionDraft, status } }
              : msg,
          ),
        };
      }),
    );
  }

  function handleTriggerAction(action: CopilotNextAction) {
    if (action.intent === "open_draft") {
      if (window.innerWidth < 1280) {
        setMobileEvidenceOpen(true);
      }
    } else if (action.intent === "ask_followup" && action.followUpPrompt) {
      handleSubmitPrompt(action.followUpPrompt);
    }
  }

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)] xl:grid-cols-[15.5rem_minmax(0,1fr)_20rem]">
      <div className="hidden min-h-0 lg:flex lg:flex-col">
        <CopilotHistorySidebar
          threads={threads}
          activeThreadId={activeThread.id}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectThread={handleSelectThread}
          onNewBriefing={handleNewBriefing}
        />
      </div>

      <section
        aria-label="Active Copilot briefing"
        className="flex h-[calc(100dvh-11rem)] min-h-[24rem] flex-col overflow-hidden rounded-2xl border border-border bg-card lg:h-auto lg:min-h-0"
      >
        <CopilotThreadPanel
          thread={activeThread}
          isAnalyzing={isAnalyzing}
          selectedCitationId={selectedCitationId}
          onSelectCitation={(id) => {
            selectCitation(id);
            if (window.innerWidth < 1280) setMobileEvidenceOpen(true);
          }}
          onTriggerAction={handleTriggerAction}
          onOpenMobileHistory={() => setMobileHistoryOpen(true)}
          onOpenMobileEvidence={() => setMobileEvidenceOpen(true)}
        />
        <CopilotComposer
          value={promptInput}
          isAnalyzing={isAnalyzing}
          presets={COPILOT_PROMPT_PRESETS}
          onChange={setPromptInput}
          onSubmit={handleSubmitPrompt}
        />
      </section>

      <div className="hidden min-h-0 xl:flex xl:flex-col">
        <CopilotEvidencePanel
          citations={activeCitations}
          selectedCitationId={selectedCitationId}
          onSelectCitation={selectCitation}
          actionDraft={activeDraft}
          onUpdateDraftStatus={handleUpdateDraftStatus}
        />
      </div>

      <Sheet open={mobileHistoryOpen} onOpenChange={setMobileHistoryOpen}>
        <SheetContent side="left" className="w-80 p-4">
          <SheetHeader className="sr-only">
            <SheetTitle>Briefing History</SheetTitle>
          </SheetHeader>
          <CopilotHistorySidebar
            threads={threads}
            activeThreadId={activeThread.id}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectThread={handleSelectThread}
            onNewBriefing={handleNewBriefing}
          />
        </SheetContent>
      </Sheet>

      <Sheet open={mobileEvidenceOpen} onOpenChange={setMobileEvidenceOpen}>
        <SheetContent side="right" className="w-88 p-4 sm:max-w-md">
          <SheetHeader className="sr-only">
            <SheetTitle>Supporting Evidence &amp; Approvals</SheetTitle>
          </SheetHeader>
          <CopilotEvidencePanel
            citations={activeCitations}
            selectedCitationId={selectedCitationId}
            onSelectCitation={selectCitation}
            actionDraft={activeDraft}
            onUpdateDraftStatus={handleUpdateDraftStatus}
          />
        </SheetContent>
      </Sheet>
    </div>
  );
}
