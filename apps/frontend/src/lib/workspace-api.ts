import { z } from "zod";

import { CONNECTION_MODE } from "@/constants/connection.constant";
import {
  contractsSchema,
  conversationsSchema,
  dashboardSchema,
  evidenceSchema,
  integrationsSchema,
  readySchema,
  rulesSchema,
  signInSchema,
} from "@/validators/workspace.validator";

export class WorkspaceError extends Error {
  constructor(
    message: string,
    readonly status = 0,
  ) {
    super(message);
  }
}

async function request(
  path: string,
  signal: AbortSignal,
  options?: RequestInit,
) {
  const response = await fetch(path, {
    credentials: "same-origin",
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.any([signal, AbortSignal.timeout(12000)]),
    ...options,
  });
  if (!response.ok) {
    const messages: Record<number, string> = {
      401: "Sign in to open this workspace.",
      403: "Your account does not have access to these records.",
      404: "This feature is unavailable in the current API configuration.",
      503: "The workspace is not ready. Check the database connection and migrations.",
    };
    throw new WorkspaceError(
      messages[response.status] ?? "The API could not complete this request.",
      response.status,
    );
  }
  return response;
}

async function read<T>(
  path: string,
  schema: z.ZodType<T>,
  signal: AbortSignal,
  options?: RequestInit,
) {
  const response = await request(path, signal, options);
  const body: unknown = await response.json().catch(() => undefined);
  const result = schema.safeParse(body);
  if (!result.success)
    throw new WorkspaceError("The API returned an unexpected response.");
  return result.data;
}

export async function loadWorkspace(path: string, signal: AbortSignal) {
  if (CONNECTION_MODE === "workspace") {
    if (path === "/dashboard/rules") {
      const [contracts, rules] = await Promise.all([
        read("/api/v1/contracts", contractsSchema, signal),
        read("/api/v1/outcome-rules", rulesSchema, signal),
      ]);
      return { kind: "rules", contracts, rules } as const;
    }
    if (path === "/dashboard/integrations") {
      return {
        kind: "integrations",
        items: await read(
          "/api/v1/integration-endpoints",
          integrationsSchema,
          signal,
        ),
      } as const;
    }
    return {
      kind: "ready",
      info: await read("/ready", readySchema, signal),
    } as const;
  }

  if (CONNECTION_MODE !== "sandbox")
    throw new WorkspaceError("Sandbox access is disabled.");
  if (
    path === "/dashboard" ||
    path === "/dashboard/campaigns" ||
    path === "/dashboard/analytics"
  ) {
    return {
      kind: "dashboard",
      summary: await read("/api/v1/dashboard", dashboardSchema, signal),
    } as const;
  }
  const inbox = path === "/dashboard/inbox" || path === "/dashboard/copilot";
  const [evidence, conversations] = await Promise.all([
    read("/api/v1/evidence", evidenceSchema, signal),
    inbox ? read("/api/v1/conversations", conversationsSchema, signal) : [],
  ]);
  return { kind: "evidence", evidence, conversations } as const;
}

export async function sandboxSession(action: "sign-in" | "sign-out") {
  if (CONNECTION_MODE !== "sandbox")
    throw new WorkspaceError("Sandbox access is disabled.");
  const signal = new AbortController().signal;
  if (action === "sign-in") {
    await read("/api/v1/demo/sign-in", signInSchema, signal, {
      method: "POST",
    });
  } else {
    const response = await request("/api/v1/demo/sign-out", signal, {
      method: "POST",
    });
    if (response.status !== 204)
      throw new WorkspaceError("Sign out could not be confirmed.");
  }
  window.location.replace(action === "sign-in" ? "/dashboard" : "/login");
}

export async function submitSandboxAction(
  action: "approve" | "verify",
  id: string,
  signal: AbortSignal,
) {
  if (CONNECTION_MODE !== "sandbox")
    throw new WorkspaceError("Sandbox access is disabled.");
  const path =
    action === "approve"
      ? `/api/v1/ai/proposals/${encodeURIComponent(id)}/approve`
      : "/api/v1/leads/verify";
  await read(path, z.object({ outcome: z.object({ id: z.uuid() }) }), signal, {
    method: "POST",
    headers: { "Idempotency-Key": `sandbox-${action}-${id}` },
  });
}
