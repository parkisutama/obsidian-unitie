// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Parkis Utama

/** Stands in for the parts of "obsidian" the pickers use: vi.mock("obsidian", () => import("./helpers/obsidian")). */
import { ElementStub } from "./dom";

export const parseYaml = (text: string): unknown => JSON.parse(text);

export class Modal {
	static last?: any;
	contentEl = new ElementStub();
	titleEl = new ElementStub();
	isOpen = false;
	constructor(readonly app: unknown) {}
	open(this: any): void {
		Modal.last = this;
		this.isOpen = true;
		this.onOpen();
	}
	close(this: any): void {
		if (!this.isOpen) return;
		this.isOpen = false;
		this.onClose();
	}
}

export const setIcon = (element: ElementStub, id: string): void => {
	element.dataset.icon = id;
};
export const setTooltip = (element: ElementStub, text: string): void => {
	element.setAttribute("aria-label", text);
};
export const getIconIds = (): string[] => ["lucide-flag", "lucide-clock", "custom-mark"];
export const registeredIcons = new Map<string, string>();
export const addIcon = (id: string, markup: string): void => {
	registeredIcons.set(id, markup);
};
export const removeIcon = (id: string): void => {
	registeredIcons.delete(id);
};

export const getIcon = (id: string): object | null =>
	getIconIds().some((icon) => icon === id || icon.replace(/^lucide-/, "") === id) ? {} : null;

export class FuzzySuggestModal {
	static last?: any;
	placeholder = "";
	constructor(readonly app: unknown) {}
	setPlaceholder(text: string): void {
		this.placeholder = text;
	}
	/** As in Obsidian: the modal restores focus on close, before the item is chosen. */
	shouldRestoreSelection = true;
	isOpen = false;
	onClose(): void {}
	open(): void {
		FuzzySuggestModal.last = this;
		this.isOpen = true;
	}
	close(): void {
		if (!this.isOpen) return;
		this.isOpen = false;
		this.onClose();
	}
	selectSuggestion(this: any, match: { item: unknown }): void {
		this.close();
		this.onChooseItem(match.item);
	}
	renderSuggestion(this: any, match: { item: string }, element: ElementStub): void {
		element.setText(this.getItemText(match.item));
	}
}

export class TFolder {
	path = "";
}

export class AbstractInputSuggest {
	static last?: AbstractInputSuggest;
	closed = false;
	constructor(
		readonly app: unknown,
		readonly input: ElementStub,
	) {
		AbstractInputSuggest.last = this;
	}
	setValue(value: string): void {
		this.input.value = value;
	}
	close(): void {
		this.closed = true;
	}
}

export class TFile {
	path = "";
	extension = "";
}

export const stringifyYaml = JSON.stringify;
export const normalizePath = (path: string): string =>
	path.replace(/\/+/g, "/").replace(/^\/|\/$/g, "") || "/";

export class Notice {
	static messages: string[] = [];
	constructor(message: string) {
		Notice.messages.push(message);
	}
}

export class MarkdownView {
	file: TFile | null = null;
	editor: unknown;
}

export class PluginSettingTab {
	containerEl = new ElementStub();
	constructor(readonly app: unknown) {}
}

/** Records registrations and, as in Obsidian, undoes them in reverse order on unload. */
export class Plugin {
	commands: { id: string; callback?(): void; editorCallback?(...args: unknown[]): void }[] = [];
	tabs: PluginSettingTab[] = [];
	protocols: string[] = [];
	saved: unknown[] = [];
	private cleanups: (() => void)[] = [];
	constructor(
		readonly app: { loadData(): Promise<unknown> },
		readonly manifest: unknown,
	) {}
	loadData(): Promise<unknown> {
		return this.app.loadData();
	}
	async saveData(data: unknown): Promise<void> {
		this.saved.push(data);
	}
	addCommand(command: Plugin["commands"][number]): void {
		this.commands.push(command);
	}
	addSettingTab(tab: PluginSettingTab): void {
		this.tabs.push(tab);
	}
	registerObsidianProtocolHandler(action: string): void {
		this.protocols.push(action);
	}
	register(cleanup: () => void): void {
		this.cleanups.push(cleanup);
	}
	registerEvent(ref: { off(): void }): void {
		this.register(() => ref.off());
	}
	unload(): void {
		for (const cleanup of this.cleanups.splice(0).reverse()) cleanup();
	}
}
