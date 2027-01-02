// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2027 Parkis Utama

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/** Obsidian calls that change the vault or the plugin's data. */
const WRITE =
	/\.(processFrontMatter|trashFile|renameFile|saveData)\s*\(|\b(vault|adapter)\s*\.(create|modify|append|process|delete|trash|rename|copy|write|mkdir|rmdir|remove)\w*\s*\(/;

const sources = readdirSync("src", { recursive: true, encoding: "utf8" })
	.filter((path) => path.endsWith(".ts"))
	.map((path) => ({
		path: path.replaceAll("\\", "/"),
		text: readFileSync(join("src", path), "utf8"),
	}));

const matching = (pattern: RegExp): string[] =>
	sources.filter(({ text }) => pattern.test(text)).map(({ path }) => path);

describe("architecture", () => {
	it("writes to the vault only from platform modules", () => {
		const writers = matching(WRITE);
		expect(writers).toContain("platform/WriteDocs.ts");
		expect(writers.filter((path) => !path.startsWith("platform/"))).toEqual([]);
	});

	it("keeps the domain independent of Obsidian and the layers above it", () => {
		const importers = matching(/from "(obsidian|\.\.\/(platform|ui)\/)/);
		expect(importers).toContain("main.ts");
		expect(importers.filter((path) => path.startsWith("domain/"))).toEqual([]);
	});
});
