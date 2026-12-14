import { defineConfig } from "vite";
import vinext from "vinext";

// Use the Node dev server locally. The Cloudflare deployment keeps its own cache and images.
export default defineConfig(({ command, isPreview }) => {
  const mode = process.env.OUTCOMEOS_MODE;
  if (
    command !== "serve" ||
    isPreview ||
    !["development", "test"].includes(process.env.APP_ENV ?? "development") ||
    (mode !== "sandbox" && mode !== "workspace")
  ) {
    throw new Error(
      "Start the local workspace with make dev or make dev-workspace.",
    );
  }
  const target = `http://127.0.0.1:${Number(process.env.API_PORT ?? 8000)}`;
  return {
    plugins: [vinext()],
    define: { __OUTCOMEOS_MODE__: JSON.stringify(mode) },
    server: {
      host: "127.0.0.1",
      strictPort: true,
      cors: false,
      proxy: {
        "^/api/v1/": target,
        "^/ready$": target,
      },
    },
  };
});
