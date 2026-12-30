import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "events-api",
		compatibilityDate: "2026-12-17",
		entrypoint,
		observability: {
			enabled: true,
			logs: { enabled: true },
			traces: { enabled: true, headSamplingRate: 0.05 },
			issues: { enabled: true },
    },
		domains: ["events-api.metalogrom.com"],
    env: {
      ADMIN_KEY: bindings.secret(),
      AI_GATEWAY_API_KEY: bindings.secret(),
      DB: bindings.d1({
        id: "b2fdcc56-8b83-48d5-a345-ce9d92e2ed7d",
        name: "events-db"
      }),
      BROWSER: bindings.browser(),
    },
	},
});
