// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2027 Parkis Utama

import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("obsidian", () => import("./helpers/obsidian"));

import { emptyDictionary } from "../src/domain/Model";
import UnitiePlugin from "../src/main";
import { MarkdownView, Notice, type Plugin } from "./helpers/obsidian";

/** One running Obsidian; plugins come and go while its listeners stay. */
function createHost(loadData: () => Promise<unknown> = async () => null) {
	const live = new Set<object>();
	const ready: (() => void)[] = [];
	const events = {
		on: () => {
			const ref = { off: () => live.delete(ref) };
			live.add(ref);
			return ref;
		},
		offref: (ref: { off(): void }) => ref.off(),
	};
	const app = {
		loadData,
		vault: { ...events, getFiles: () => [] },
		metadataCache: events,
		workspace: {
			...events,
			trigger: () => {},
			getLeavesOfType: () => [],
			getActiveFile: () => null,
			onLayoutReady: (callback: () => void) => ready.push(callback),
		},
	};
	return {
		start() {
			const plugin = new UnitiePlugin(
				app as never,
				{ id: "unitie", dir: "plugins/unitie" } as never,
			);
			plugin.onload();
			return plugin as unknown as Plugin & { api: UnitiePlugin["api"] };
		},
		/** Runs the callbacks still queued, whoever queued them. */
		layoutReady: () => {
			for (const callback of ready.splice(0)) callback();
		},
		listeners: () => live.size,
	};
}

beforeEach(() => {
	Notice.messages = [];
});

describe("plugin lifecycle", () => {
	it("attaches nothing when the layout becomes ready after unload", () => {
		const host = createHost();
		host.start().unload();
		host.layoutReady();
		expect(host.listeners()).toBe(0);
	});

	it("registers one set of handlers after a reload", () => {
		const host = createHost();
		const first = host.start();
		host.layoutReady();
		const attached = host.listeners();
		expect(attached).toBeGreaterThan(0);
		first.unload();
		expect(host.listeners()).toBe(0);

		const second = host.start();
		host.layoutReady();
		expect(host.listeners()).toBe(attached);
		expect(second.commands.map(({ id }) => id).sort()).toEqual([
			"link-or-create-object",
			"open-unitie",
			"set-property-value",
			"toggle-hidden-properties",
		]);
		expect(second.tabs).toHaveLength(1);
		expect(second.protocols).toEqual(["unitie"]);
	});

	it.each([
		["damaged", async () => ({ payload: 1 })],
		["unreadable", () => Promise.reject(new Error("broken"))],
	])("loads with a %s dictionary and never writes it", async (_, loadData) => {
		const host = createHost(loadData);
		const plugin = host.start();
		host.layoutReady();
		expect(await plugin.api?.getSnapshot()).toBeUndefined();
		const command = plugin.commands.find(({ id }) => id === "link-or-create-object");
		command?.editorCallback?.({}, new MarkdownView());
		expect(Notice.messages).toEqual(["Unitie: define an object in Settings first."]);
		expect(plugin.saved).toEqual([]);
	});

	it("explains when settings cannot be opened", () => {
		const plugin = createHost().start();
		plugin.commands.find(({ id }) => id === "open-unitie")?.callback?.();
		expect(Notice.messages).toEqual(["Open Settings → Unitie to configure the plugin."]);
	});

	it("disposes the metadata API on unload", async () => {
		const plugin = createHost(async () => ({ payload: emptyDictionary() })).start();
		const api = plugin.api;
		expect(await api?.getSnapshot()).toBeDefined();
		plugin.unload();
		expect(plugin.api).toBeUndefined();
		expect(await api?.getSnapshot()).toBeUndefined();
	});
});
