import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/worker.ts" with { type: "cf-worker" };

export default defineConfig({
  accountId: "9bcbdd98a5e8c11203c93aadb1d04ace",
  worker: {
    name: "fstudio",
    entrypoint,
    compatibilityDate: "2027-01-01",
    compatibilityFlags: ["nodejs_compat"],
    domains: ["fstudio.jessejesse.com"],
    assets: {
      notFoundHandling: "single-page-application",
      runWorkerFirst: ["/api/*", "/b/*", "/healthz"],
    },
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true, headSamplingRate: 0.05 },
    },
    env: {
      FLOATER_KV: bindings.kv({ id: "77c98a2a08704d0185f8187f441c06e4" }),
    },
  },
});
