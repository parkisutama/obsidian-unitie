---
title: Quality roadmap implementation plan
created: 2027-01-02T07:00:00+07:00
tags: [unitie, engineering, plan]
status: active
authority: plan
owner: Parkis Utama
---

# Quality Roadmap Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Status lives in [tasks/todo.md](../../../tasks/todo.md), not in this plan.

**Goal:** Close every Univeritas quality finding that Unitie owns, and hand the remaining ones to their owner with evidence.

**Architecture:** Integrate the shared baseline first, then fix Q3d in two separate PRs: plugin lifecycle and unsafe values. Coverage floors rise only after the new tests are measured. Native checks and repository settings belong to the maintainer.

**Tech Stack:** TypeScript 6.0.3, Obsidian API 1.14.4, Vitest 5.1.2, Biome 2.6.8, ESLint 9.39.5 with eslint-plugin-obsidianmd 0.6.0.

**Spec:** [Univeritas quality roadmap](https://github.com/parkisutama/obsidian-univeritas/blob/main/docs/quality-roadmap.md) (local: `../docs/quality-roadmap.md`), [engineering standard](https://github.com/parkisutama/obsidian-univeritas/blob/main/docs/obsidian-plugin-engineering-standard.md), [AGENTS.md](../../../AGENTS.md).

## Progress

Updated 2027-01-02. The maintainer approved this plan on 2027-01-02, including the three lint exceptions in Task 3.

| Task | Register | Depends on | State |
| --- | --- | --- | --- |
| 1 Shared baseline | T65 | Univeritas baseline on its `main` | Merged in [#5](https://github.com/parkisutama/obsidian-unitie/pull/5). Links to the roadmap stay broken until it is on the Univeritas `main` |
| 2 Stop work after unload | T66 | None | Done in [#6](https://github.com/parkisutama/obsidian-unitie/pull/6). Confirmed natively against the released 0.0.1 |
| 3 Unsafe values and callbacks | T67 | None | Done in [#6](https://github.com/parkisutama/obsidian-unitie/pull/6). Exceptions approved, popout check passed on 1.16.3 |
| 4 Coverage floors | T68 | Tasks 2, 3 and 7 | Done in [#6](https://github.com/parkisutama/obsidian-unitie/pull/6), where Verify passes the new floors |
| 5 Native acceptance | T69 | Tasks 1 to 4 and 7 | Partly done on desktop 1.16.3, see [QA](../../qa.md). 1.14.4 and mobile open |
| 6 Release controls | T70 | None for the ruleset | Not started, maintainer |
| 7 Vault write boundary | T71 | None | Done in [#6](https://github.com/parkisutama/obsidian-unitie/pull/6) |

| Measure, Node 24.24.0 on Linux | `316fce8` | PR #6 |
| --- | --- | --- |
| Tests | 679 | 690 |
| Coverage, statements / branches / functions / lines | 91.15 / 84.27 / 91.98 / 93.38 | 92.33 / 84.99 / 93.67 / 94.4 |
| Missed lines in `src/main.ts` | 60 of 114 | 19 of 117 |
| Full preset, excluding `obsidianmd/*` | 13 errors, 3 warnings | 1 error, 1 warning |
| Biome warnings | 195 | 194 |
| REUSE 3.3, CLI 6.3.0 | Not run | Compliant, 421 files |

Locally the `verify` gates ran as separate parallel commands. CI ran `pnpm run verify` itself on both PRs.

## Global Constraints

- Node 24 and pnpm 12.10.1. `minAppVersion` and the `obsidian` package stay at 1.14.4. TypeScript stays at 6.
- Shared files (`conformance/`, `eslint.config.mjs`, `.github/`, shared pins) change only in Univeritas and arrive by sync.
- Keep standardization separate from product work. One PR per task, Conventional Commit titles.
- Every fix has a regression test that fails before the fix. Thresholds are only raised.
- "Avoid type assertions that hide unsafe results." Resolve each finding or record a narrow, reviewed rationale.
- Domain code does not import Obsidian. Keep SPDX headers. Preserve unknown note properties and user edits.
- Run `pnpm run check` per change and `pnpm run verify` before pushing. Use synthetic data only.
- Commit, push and any GitHub change need maintainer authorization. Never merge a Release PR, tag, publish or edit `version`.

## Review Focus

1. Unitie is disabled while Obsidian is still restoring its layout: nothing attaches afterwards (Task 2).
2. Unitie is enabled again after being disabled: each command and handler exists once (Task 2).
3. `data.json` is damaged or unreadable at startup: the plugin loads, notes stay native, commands say why (Task 2).
4. A property holds a nested mapping where a number belongs: the message shows the content, not `[object Object]` (Task 3).
5. The object trigger is typed while a non-Markdown view is active: nothing opens and nothing is written (Task 3).

## Baseline

Measured at `316fce8` on 2027-01-02, Linux, Node 24.24.0. Every `verify` gate passed.

| Measure | Result |
| --- | --- |
| Tests | 679 passed in 54 files |
| Coverage, statements / branches / functions / lines | 91.15 / 84.27 / 91.98 / 93.38, floors 89 / 83 / 91 / 92 |
| Full upstream preset, excluding `obsidianmd/*` | 13 errors, 3 warnings |
| `lint:obsidian` | 1 warning, `prefer-setting-definitions` |
| Biome | 195 warnings: 160 non-null assertions, 31 `any`, 2 `!important`, 1 unused variable, 1 shared regex |
| Peer check and audit | No issues, no known advisories |
| Conformance, toolchain and ESLint files | Identical to the Univeritas templates |

## Findings

| Priority | Finding | Evidence | Resolution |
| --- | --- | --- | --- |
| P0 | Q1, LNT-03, LNT-04, REL-01, REL-03, REL-05 | Implemented on `chore/univeritas-standard`, absent from `main`. | Task 1 |
| P0 | Q2, full preset in CI | Owned by Univeritas. | Supply the Task 3 classification. Add no local gate. |
| P1 | **Q3d, reload. Confirmed defect.** | A probe unloaded the plugin and then ran its `onLayoutReady` callback. Four vault listeners were added and none removed. The normal order adds four and removes four. | Task 2 |
| P1 | Q3d, test gap | 60 of 114 lines missed in `src/main.ts`. | Task 2 |
| P1 | Q3d, unsafe values and callbacks | 13 errors and 3 warnings, classified in Task 3. `progressValue({ a: 1 })` returns `[object Object]`. No current caller displays that, so it is latent. | Task 3 |
| P1 | VER-01, VER-02, VER-12, VER-27 | [QA](../../qa.md) covers desktop 1.16.2 only. | Task 5, maintainer |
| P1 | TMP-04, tag rulesets | The GitHub API returned an empty ruleset list. | Task 6, maintainer |
| P1 | New: vault writes outside `src/platform/` | `processFrontMatter` was called in two `src/ui/` files. The standard asks for one directory, enforced by an architecture test. None existed. | Task 7 |
| P2 | Coverage floors | Measured values exceed the floors by up to 2 points. | Task 4 |
| P2 | Biome warnings in Unitie files | Unused `formWith` in `tests/object-page.test.ts:210`. | Task 4 |
| P2 | TMP-09, WRK-04, VER-22, VER-24 | Partly verified, see Task 6. | Task 6 |
| P2 | Q7, install and rollback guides | The README covers source installs only. | Blocked by D1 |
| Later | Q4, Q6, DEP-06 | Univeritas decides Q4. Unitie type-checks against API 1.16.0, and Q6 starts in Unisastra. ESLint 10 is blocked by peers. | No local change |
| Later | New: backup retention | `Store` keeps one backup per saved revision and never removes one. ADR-001 mentions rotation. Deleting recovery data needs a maintainer decision. | No change |
| Hold | Q5 | TypeScript 7 awaits official Obsidian support. | None |

VER-06 concerns Obsidian itself. Unitie already refuses `..` in icon and documentation folders, with tests.
Findings that name only other plugins (Q3a–c, TMP-07, COV-01, COV-02) are out of scope.

---

### Task 1: Integrate the shared baseline (P0)

**Files:** none beyond the 18 non-skill files and the `skills/` folder already changed on `chore/univeritas-standard`.

- **Step 1: Confirm** the Univeritas standard and roadmap are on its `main`, because `AGENTS.md` links there. If not, stop and tell the maintainer.

- **Step 2: Run** the four commands below. Expected: all exit 0.

  ```sh
  pnpm install --frozen-lockfile
  pnpm peers check
  pnpm audit --audit-level high
  pnpm run verify
  ```

- **Step 3: Run** `node templates/tools/toolchain.mjs --check obsidian-unitie` from Univeritas. Expected: no drift.

- **Step 4: With authorization, open a PR** titled `chore: adopt Univeritas tooling and quality gates`.

- **Step 5: Recommend closing Dependabot PR #3.** Its Verify job fails on `shared tools are on the standard version line`. Shared pins move in Univeritas.

**Acceptance:** Verify, Test (Windows) and Commit messages pass on the PR. Coverage passes the existing floors on hosted CI. Only the maintainer merges.

### Task 2: Stop work after unload (P1, Q3d)

**Files:**

- Modify: `src/main.ts` (`decorateProperties`), `tests/helpers/obsidian.ts`
- Create: `tests/main-lifecycle.test.ts`

**Interfaces:**

- `tests/helpers/obsidian.ts` gains `Plugin`, `PluginSettingTab` and `MarkdownView`. `Plugin` records commands, tabs and protocol handlers. Its `unload()` runs registered cleanups in reverse and releases events passed to `registerEvent`.

- The host stand-in `createHost` stays in the test file, its only user. `start()` runs a new plugin on the same app, `layoutReady()` runs queued callbacks and `listeners()` counts live event refs.

- **Step 1: Write the failing test** `attaches nothing when the layout becomes ready after unload`:

  ```ts
  const host = createHost();
  host.start().unload();
  host.layoutReady();
  expect(host.listeners()).toBe(0);
  ```

- **Step 2: Run** `pnpm exec vitest run tests/main-lifecycle.test.ts`. Expected: FAIL, 4 listeners instead of 0.

- **Step 3: Implement.** In `decorateProperties`, add a local `unloaded` flag, set it in the existing `register` cleanup, and return early from the `onLayoutReady` callback when it is set.

- **Step 4: Run** the same command. Expected: PASS.

- **Step 5: Add characterization tests** in the same file. These should pass without further source changes. Treat a failure as a new finding.
  - `registers one set of handlers after a reload`: after start, layout ready and unload, `listeners()` is 0. After a second start with layout ready it equals the count from the first cycle. The second instance has the command IDs `open-unitie`, `link-or-create-object`, `toggle-hidden-properties` and `set-property-value` once each, one tab and one protocol handler.
  - `loads with a damaged dictionary`: with data `{ payload: 1 }` and with a rejected `loadData`, `start()` does not throw and `saveData` is never called. **Link or create object** shows `Unitie: define an object in Settings first.`
  - `explains when settings cannot be opened`: without `app.setting`, **Open settings** shows `Open Settings → Unitie to configure the plugin.`
  - `disposes the metadata API on unload`: `plugin.api` is undefined and a snapshot from the retained API resolves to undefined.

- **Step 6: Run** `pnpm run verify`. Expected: exit 0.

- **Step 7: Commit** `fix: stop loading icons after Unitie is disabled`.

**Acceptance:** No listener survives unload in either order. No duplicate command or handler after reload. Failure paths never write the dictionary.

### Task 3: Resolve unsafe values and callbacks (P1, Q3d)

**Files:**

- Modify: `src/domain/{Compose,Delete,NoteValues,Presentation,Values}.ts`, `src/platform/VaultProperties.ts`, `src/ui/{ObjectLinkPicker,ObjectTrigger,PropertyValues,routes}.ts`
- Test: `tests/{presentation,note-values,vault-properties,object-trigger,object-lookup,property-values}.test.ts`

**Interfaces:**

- `src/domain/Values.ts` exports `displayValue(value: unknown): string`. It is the existing `display` function moved from `NoteValues.ts`.

| Location | Finding | Resolution |
| --- | --- | --- |
| `Presentation.ts:57` | Object stringification | Use `displayValue`. |
| `NoteValues.ts:147,152` | `any` from `Array.isArray` | Annotate the list item as `unknown`. |
| `Compose.ts:79` | `any` spread | Narrow with `typeof initial === "object"`, since `PropertyValue` has only one object form. |
| `Compose.ts:104`, `Settings.ts:198–200` | Unbound method, 4 reports | Current callers pass plain functions or closures, so no receiver is lost. Declare the `yaml` parameter and all `PageContext` callbacks as function properties. |
| `Delete.ts:80` | Needless assertion | Remove it and the unused import. |
| `VaultProperties.ts:71` | Call on `Function` | Call it as the neighbouring methods are called, after the `typeof` check, with `manager` as receiver. |
| `PropertyValues.ts:119` | `any` argument | Typed once in `updateFrontmatter`, see Task 7. |
| `PropertyValues.ts:59` | `this` alias | Store `{ close: () => this.close() }`. |
| `ObjectLinkPicker.ts:151`, `ObjectTrigger.ts:51` | Deprecated `activeLeaf` | Use `getActiveViewOfType(MarkdownView)`. |
| `Markdown.ts:23` | Control characters in a regex | **Exception.** Removing them from file names is the purpose. Biome already has a reasoned suppression. |
| `Draft.ts:200` | Deprecated `keyCode` | **Exception.** Code 229 detects an IME Enter when `isComposing` is already false. `tests/value-page.test.ts:444` covers it. |
| `Settings.ts:22` | `prefer-setting-definitions` | **Exception, approved by the maintainer 2027-01-02.** The tab is a multi-page editor. Its content stays out of Obsidian's settings search. Review again when the minimum app changes. |

- **Step 1: Write failing tests.**
  - `shows the content of an invalid progress value`: `progressValue({ a: 1 })` equals `{ kind: "invalid", raw: '{"a":1}' }`, and `progressValue([1, 2])` has `raw` `"1, 2"`.
  - Extend the trigger test: with `getActiveViewOfType` returning `null`, a typed symbol opens no picker.
  - Change the fake workspaces in `object-trigger` and `object-lookup` from `activeLeaf` to `getActiveViewOfType`.
- **Step 2: Run** `pnpm exec vitest run tests/presentation.test.ts tests/object-trigger.test.ts tests/object-lookup.test.ts`. Expected: the new and converted cases fail.
- **Step 3: Add characterization tests** before refactoring. They pass on the old code.
  - `keeps the receiver when reading types`: a manager whose `getAllProperties` reads `this.all` returns its types, and one that throws returns an empty map.
  - `reports mixed values in a list`: `summarizeNoteValues("list", "k", [{ k: ["a", { b: 1 }] }])` keeps `a` and reports `{"b":1}` as mismatched.
- **Step 4: Implement** the table.
- **Step 5: Run** `pnpm run verify`. Expected: exit 0.
- **Step 6: Run** the script under [Lint evidence](https://github.com/parkisutama/obsidian-univeritas/blob/main/docs/quality-roadmap.md#lint-evidence). Expected: only `Markdown.ts` `no-control-regex` (error) and `Draft.ts` `no-deprecated` (warning).
- **Step 7: Commit** `fix: handle unexpected property values and inactive views safely`. Put the before and after reports and the three exceptions in the PR.

**Acceptance:** 13 errors and 3 warnings fall to 1 and 1, each with a reviewed reason. No new assertion, suppression or change to note data. The `activeLeaf` change also needs the popout check in Task 5.

### Task 4: Raise floors and clear local warnings (P2)

**Files:** Modify `vitest.config.mts`, `tests/object-page.test.ts:210`.

- **Step 1: Remove** the unused `formWith` binding.
- **Step 2: Run** `pnpm run test:coverage` twice after Tasks 2 and 3. Set each threshold to the integer part of the lower result. Each must be at least 91 / 84 / 91 / 93. Update the date in the comment. Result: 92 / 84 / 93 / 94 from two equal runs.
- **Step 3: Run** `pnpm run verify`. Expected: exit 0 and at most 194 Biome warnings.
- **Step 4: Commit** `test: raise coverage floors to measured results`.

**Acceptance:** Hosted CI passes the new floors. Leave these for Q2 and D2 in Univeritas: 191 warnings in tests (160 non-null, 31 `any`), the shared regex, and two intentional `!important` rules that keep hidden elements hidden. Do not rewrite tests in bulk before that policy exists.

### Task 5: Native acceptance (P1, maintainer)

**Files:** Modify `docs/qa.md`.

Use a disposable vault and the build from Tasks 1–4. An agent may prepare the vault and record reported results.

- **Step 1: Deploy** with `pnpm run deploy` and confirm three fresh timestamps (VER-12).
- **Step 2: Run** the [Unitie checklist](https://github.com/parkisutama/obsidian-univeritas/blob/main/docs/native-acceptance-checklists.md#unitie) on desktop 1.14.4 in the main window, then a popout, then on mobile.
- **Step 3: Check the changes from this plan.**
  - Disable Unitie while Obsidian restores a large workspace. No error appears and no `unitie-` icon remains.
  - In a popout, type the object trigger and pick a note. The link lands in that editor.
- **Step 4: Record** version, platform, build commit, result and everything unchecked in `docs/qa.md`.

**Acceptance:** VER-02 and VER-27 close only when all three surfaces have recorded results. Automated tests do not count.

### Task 6: Release controls and register updates (P1–P2, maintainer)

- **Step 1: Add two tag rulesets** for `*.*.*`, as described in [Extraction](https://github.com/parkisutama/obsidian-univeritas/blob/main/docs/unitie-extraction.md). One restricts creation, with bypass for the releasing actor. One restricts updates and deletions, without bypass. This closes TMP-04 for Unitie.
- **Step 2: Update the Univeritas register** with this evidence, in a Univeritas PR.

| ID | Verified 2027-01-02 | Still open |
| --- | --- | --- |
| TMP-09 | Tag `0.0.1` is at `4869ec3`. All four assets pass attestation for that commit. The zip has the `unitie/` folder. `main` requires the three checks, and squash merge, secret scanning, push protection and private reporting are on. | Rulesets, installing the published files |
| WRK-04 | Strict types, lint and conformance pass. No built stylesheet is tracked. LIC-01 is closed locally. | Merge of Task 1 |
| VER-22 | The 0.0.1 workflow built, attested and uploaded. | First release with the added `GITHUB_SHA` check |
| VER-24 | PR #3 tried to move shared pins under the old configuration. | Next Dependabot run after Task 1 |

**Acceptance:** Each register entry links to its PR, run or QA record. Release decisions stay with the maintainer.

### Task 7: Keep vault writes in one directory (P1)

**Files:**

- Create: `src/platform/Frontmatter.ts`, `tests/architecture.test.ts`
- Modify: `src/ui/CreateDialog.ts`, `src/ui/PropertyValues.ts`

**Interfaces:** `updateFrontmatter(app: App, file: TFile, change: (frontmatter: Record<string, unknown>) => void): Promise<void>` wraps `processFrontMatter`.

- **Step 1: Write the failing test** `writes to the vault only from platform modules`. It scans `src/` for Obsidian write calls. Before the fix it reports `ui/CreateDialog.ts` and `ui/PropertyValues.ts`.
- **Step 2: Add** `keeps the domain independent of Obsidian and the layers above it`. It passes on the old code.
- **Step 3: Move** both calls behind `updateFrontmatter`. Run the property value, Templater and dialog tests.
- **Step 4: Commit** `refactor: route frontmatter writes through the platform layer`.

**Acceptance:** Both architecture tests pass. Note contents and error messages do not change.

## Order

Task 1 comes first. Tasks 2 and 3 can then be separate branches, with Task 2 first because it fixes a confirmed defect. Task 4 follows both, then Task 5. Task 6 step 1 can happen at any time before the next release.
Task 7 is independent. The tasks are registered as T65–T71 in [tasks/todo.md](../../../tasks/todo.md), the status source for this repository.
