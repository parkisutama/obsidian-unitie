// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2027 Parkis Utama

import type { App, TFile } from "obsidian";

/** Changes a note's frontmatter. An error thrown by change reaches the caller. */
export function updateFrontmatter(
	app: App,
	file: TFile,
	change: (frontmatter: Record<string, unknown>) => void,
): Promise<void> {
	return app.fileManager.processFrontMatter(file, change);
}
