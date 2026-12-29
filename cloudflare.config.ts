import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "locale-api",
		compatibilityDate: "2026-12-17",
		entrypoint,
		observability: {
			enabled: true,
			logs: { enabled: true },
			traces: { enabled: true, headSamplingRate: 0.05 },
			issues: { enabled: true },
    },
		domains: ["locale-api.metalogrom.com"],
    env: {
      ADMIN_KEY: bindings.secret(),
      AI_GATEWAY_API_KEY: bindings.secret(),
      DB: bindings.d1({
        id: "58efabec-4820-4faf-b9a4-158cb80c8bf0",
        name: "locale-db"
      }),
      BROWSER: bindings.browser(),
    },
	},
});
