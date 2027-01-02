# AGENTS.md — Unitie

## Development routing

1. Check the target repository, branch, HEAD and local changes. Preserve unfinished work. Read the local constraints below before editing.
2. Use `skills/univeritas-route/SKILL.md` to choose one method for the requested outcome. Read only the relevant plan, decisions, source and tests. Respect scope limits such as “review saja”.
3. Resume an existing task branch or start a short-lived GitHub Flow branch before new artifacts. Keep shared tooling changes separate from product work.
4. For stage 6, use `docs/specs/<slug>/plan.md` relative to the plugin root. Use the same lowercase kebab-case slug across plugins. This overrides skill defaults and dated filenames.
5. For the Univeritas quality roadmap, open or update `docs/specs/quality-roadmap/plan.md`. Reuse existing task registers. Create adjacent `spec.md` or `tasks.md` only as needed.
6. Resolve the current worktree with `git rev-parse --show-toplevel`. Check `git worktree list` for pending work. Move plans as regular files. Leave no symlink or redirect. Start a dependent worktree from a commit containing the plan, or coordinate with the current writer first.

Use the approved PRD, SPEC and ADRs for decisions. Record G1 in the PRD, G2 in the SPEC or bounded PR, and G3 in the release record or patch PR. Reuse explicit decisions within their scope. Never infer approval from a prompt example, elapsed time or passing tests.

## Quality and handoff

- Follow the [engineering standard](https://github.com/parkisutama/obsidian-univeritas/blob/main/docs/obsidian-plugin-engineering-standard.md) and [quality roadmap](https://github.com/parkisutama/obsidian-univeritas/blob/main/docs/quality-roadmap.md#repository-handoff). In the local Univeritas workspace, prefer the checked-out copies in `../docs/`. Standalone checkouts use their own tracked configuration.
- Use Node from `.node-version`, pnpm from `package.json` and shared pins from `conformance/toolchain.json`. Install with `pnpm install --frozen-lockfile`. Propose shared tool, workflow and skill changes in Univeritas first.
- Work one testable task at a time. Reproduce defects with a failing regression test. Preserve data, identifiers, SPDX notices and platform constraints. Update affected documentation and link the task to evidence.
- Run focused tests and `pnpm run check` per task. Run `pnpm run verify` before integration or push. Check peers and audit the full graph for dependency changes. Report failures and skipped checks. Never bypass hooks or weaken gates.
- Keep credentials, private vault data and raw session logs out of reports and delegated work. Do not read secrets. Treat `dev`, `deploy` and native scripts as potential vault writes. Verify the authorized test target first.
- Follow the repository's explicit permissions. Review the staged diff and use Conventional Commits when authorized. A local commit grants no permission to push, open a PR, merge, change remotes, deploy or release.
- Record branch, tested SHA, results, native gaps, blockers and next action in the applicable local handoff. Distinguish local checks, hosted CI and native Obsidian acceptance.
- For a progress report, verify the Univeritas root. If the worktree is elsewhere, inspect the parent of the primary plugin checkout from `git worktree list`. From the verified Univeritas root, follow `docs/progress/README.md` and update only `docs/progress/<manifest.id>.md`. Preserve history. If unavailable, return a draft and state that it was not saved.

## Read first

Read [Unitie.md](Unitie.md), [the engineering proposal](ENGINEERING.md), [accepted decisions](docs/decisions/), [the existing product plan](docs/specs/product/plan.md), and [the task list](tasks/todo.md).
Keep decisions, status and [QA evidence](docs/qa.md) in their own records.
Use [CONTRIBUTING.md](CONTRIBUTING.md) for the shared engineering and release process.

## Product invariants and architecture

- Keep dictionary identities stable across renames, exports and repeat imports. Preserve unknown note properties and user edits.
- Keep domain logic independent of Obsidian in `src/domain/`. Route writes through `src/platform/`. UI belongs in `src/ui/`.
- Treat vault and imported data as untrusted. Follow the [threat model](docs/threat-model.md). Never read secrets or deploy to a working vault.
- Use the owning document and window, remove listeners on unload, preserve mobile fallback commands and scope CSS to Unitie.

## Local workflow

Keep [tasks/todo.md](tasks/todo.md) as the task status register. Register newly approved work there and link its initiative plan.
Only `dev` and `deploy` may copy to a test vault. Do not commit, push or change remotes without maintainer authorization.

## Licensing and documentation

Keep SPDX and copyright headers on source, scripts and tests. Record upstream files and adaptations in [third-party notices](THIRD_PARTY_NOTICES.md).
Write technical documentation in English with frontmatter. Preserve the Indonesian coordination rules below.

## Native acceptance

Test the minimum Obsidian version in `manifest.json` on desktop, in a popout and on mobile with synthetic data.
Record actual results and unchecked cases separately. Automated tests cannot establish native acceptance.

## Koordinasi subagen

Untuk pelaksanaan [rencana Unitie](docs/specs/product/plan.md), gunakan [daftar tugas](tasks/todo.md) sebagai sumber status. Koordinator aktif menjalankan pengalihan berikut tanpa menunggu instruksi ulang. Aturan ini berlaku pada pekerjaan agen, bukan pada plugin yang dipasang pengguna.

## Urutan model per peran

| Peran | Utama | Cadangan 1 | Cadangan 2 | Cadangan 3 |
| --- | --- | --- | --- | --- |
| K · integrasi yang didelegasikan | Codex GPT-6.2 Sol | Claude Sonnet | Codex GPT-6 Luna untuk bagian rutin | Koordinator aktif |
| R · arsitektur dan risiko data | Claude Opus | Codex GPT-6.2 Sol high | Claude Sonnet | Peninjau Codex Astra independen |
| L · domain dan UI | Codex GPT-6 Luna | Claude Sonnet | Codex GPT-6.2 Sol | Claude Haiku untuk bagian rutin |
| F · contoh sintetis, tes dan dokumentasi | OpenCode DeepSeek V4.1 Flash Free | Claude Haiku | Codex GPT-6 Luna | Codex GPT-6.2 Sol |

Pilih model yang tersedia dan terautentikasi. Untuk Claude CLI gunakan alias `opus`, `sonnet`, `haiku`. Prioritaskan Sonnet 5.6 jika ID versi tersebut terkonfirmasi. Untuk subagen Codex gunakan `gpt-6.2-sol`, `gpt-6-luna` atau `gpt-6.3-astra`. Untuk F gunakan `opencode/deepseek-v4.1-flash-free`. Jangan menganggap akses katalog sebagai bukti kuota. Jangan mengirim isi vault, kredensial atau data pribadi ke penyedia.

## Pengalihan oleh koordinator

1. Sebelum delegasi, catat ID, peran, model, batas berkas, kondisi awal termasuk perubahan lokal, target uji dan langkah berikutnya di `tasks/handoff-Txx.md` dengan nomor tugas sebenarnya. Perbarui sesudah setiap perubahan bermakna dan uji. Maksimal dua tugas paralel, satu penulis per berkas.
2. Jika konteks penuh atau batas keluaran memotong pekerjaan, lanjutkan di sesi baru dengan ringkasan dan potongan tugas lebih kecil. Jika kuota token habis, langsung pilih cadangan berikutnya. Lewati semua model yang memakai kuota akun yang sama sampai waktu reset yang dilaporkan. Jika hanya satu model sibuk atau tidak tersedia, lewati model itu saja.
3. Untuk pembatasan laju sementara, ikuti waktu tunggu layanan bila singkat dan coba sekali lagi. Jika gagal, pilih penyedia lain yang tersedia. Jangan mengulang model yang sudah gagal dalam putaran yang sama. Kegagalan tes, penolakan izin dan kesalahan kode tidak memicu perpindahan untuk menghindari pembatasan.
4. Pastikan pekerja lama berhenti sebelum pengganti menulis. Jika statusnya belum pasti, lanjutkan hanya pekerjaan terpisah. Bandingkan isi aktual dengan catatan awal, termasuk berkas baru yang belum dilacak Git. Pertahankan pekerjaan pengguna. Catat hasil parsial, alasan pindah dan model pengganti. Kirim hanya konteks tugas yang diperlukan.
5. Pengganti memeriksa perubahan parsial dan mengulang uji terkait sebelum melanjutkan. Untuk penulisan data atau impor yang terputus, periksa keadaan akhir terlebih dahulu. Jangan mengulang efek samping secara buta. Tugas selesai hanya setelah bukti verifikasi diperiksa. Peninjau independen tidak boleh meninjau pekerjaannya sendiri.
6. Bila tidak ada cadangan yang sesuai, simpan status terhambat dan lanjutkan tugas independen yang siap. Pada awal sesi berikutnya, baca semua catatan serah terima yang masih aktif sebelum membagikan pekerjaan. Tutup catatan setelah integrasi terverifikasi.

Prosedur ini membutuhkan koordinator aktif. Jika sesi induk berhenti, catatan digunakan untuk melanjutkan saat koordinator berikutnya aktif. Tidak ada proses latar yang memulai ulang sesi induk.

## Release

Releases follow the workspace engineering standard. The human release gate is merging the Release PR.

- Never merge a Release PR, create a tag, or publish a release. Never edit `version` in `package.json` or `manifest.json` by hand; the Release PR does it.
- Write pull request titles as Conventional Commits: the title becomes the commit on `main` and decides the next version and the changelog entry.
- When a Release PR for a **minor or major** version is open and the maintainer asks for the release record:
    1. Copy `docs/releases/TEMPLATE.md` to `docs/releases/X.Y.Z.md` on the Release PR branch.
    2. Fill the evidence summary from the CI run of that pull request and link the changelog section.
    3. Under native acceptance, list only what the maintainer reports having checked in Obsidian; list everything else under "Not checked". Automated checks are not native acceptance.
    4. Leave `Decision: pending`. Only the maintainer sets `approved`.
- When `minAppVersion` changes, add `"<next version>": "<new minAppVersion>"` to `versions.json` in the Release PR. `pnpm run verify` fails until it is there.
- A patch release needs no release record; the Release PR description is enough.
