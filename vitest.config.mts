import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
	resolve: {
		alias: [
			{
				find: /^obsidian$/,
				replacement: fileURLToPath(new URL("./tests/fixtures/obsidian.ts", import.meta.url)),
			},
		],
	},
	test: {
		include: ["tests/**/*.test.ts"],
		setupFiles: ["./tests/helpers/setup.ts"],
		passWithNoTests: false,
		coverage: {
			provider: "v8",
			include: ["src/**/*.ts", "scripts/**/*.mjs"],
			reporter: ["text-summary", "lcov"],
			// Measured across all source and scripts on 2027-01-02. Only raise these floors.
			thresholds: { statements: 92, branches: 84, functions: 93, lines: 94 },
		},
	},
});
