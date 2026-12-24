import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "code-projects",
    compatibilityDate: "2026-12-17",
    entrypoint,
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true, headSamplingRate: 0.05 },
      issues: { enabled: true },
    },
    env: {
      WORLD: bindings.text("World"),
      D1: bindings.d1({
        id: "9a03cf6e-48ae-4d21-9cae-7acb7b7d22ed",
        name: "my-database",
      }),
      BETTER_AUTH_URL: bindings.text("http://localhost:5173"),
      BETTER_AUTH_SECRET: bindings.text("BETTER_AUTH_SECRET"),
    },
  },
});
