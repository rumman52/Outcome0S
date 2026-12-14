import { defineConfig } from "@playwright/test";
import { randomUUID } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";

const baseURL = "http://127.0.0.1:5181";

export default defineConfig({
  testDir: "./e2e/frontend",
  testMatch: "**/*.journey.ts",
  expect: { timeout: 15000 },
  use: { baseURL },
  timeout: 60000,
  workers: 1,
  webServer: {
    command: "cd ../.. && make dev",
    env: {
      APP_ENV: "test",
      FRONTEND_PORT: "5181",
      API_PORT: "8181",
      OUTCOMEOS_DEMO_DB: join(tmpdir(), `outcomeos-${randomUUID()}.json`),
    },
    url: baseURL + "/login",
    reuseExistingServer: false,
    timeout: 120000,
  },
});
