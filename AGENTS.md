# StupCard Creator

Frontend-only web app for designing custom collectible cards: write a Card's content, then arrange its Layout on the card face. No backend; all data stays in the browser.

Stack: `package.json`. Libraries not installed yet are chosen already; `docs/build-plan.md` names each one in the task that first uses it.

## Domain language

Name code, UI copy, and commits with the terms in `GLOSSARY.md`. Read it before naming anything new. When a term is new or contested, use the `domain-modeling` skill to settle it in the glossary first.

## Decisions

`docs/adr/` records why the architecture is shaped this way. Read the relevant ADR before changing storage, the Card/Layout data model, layout editing, or bundled art assets. A change that contradicts an ADR gets a new ADR that supersedes it.

## Workflow

- Scope and feature questions: `PRODUCT.md` holds users, purpose, capabilities, and product principles.
- UI work: run the `impeccable` skill. It reads `PRODUCT.md`, and writes `DESIGN.md` once the visual direction is set.
- Building the Landing page, Gallery, Editor, or Showcase: read its brief in `docs/design/` first, plus `docs/design/direction.md` for the shared look. Each brief lists open decisions to ask about.
- Stored schema: until task 9.5 in `docs/build-plan.md` is ticked, change version 1 in place, since nothing is released. After that, any change ships with a migration, a Valibot schema for the new version, and a test that loads the previous version's data.
- Tests (unit `*.spec.ts` beside the module they test, `e2e/`): the user approves every added or changed test in this chat before it goes into a PR. Show the test diff, say what each test checks, and wait for an explicit yes. A later edit to an approved test needs a fresh approval.
- GitHub config (`.github/`: workflows and anything else there): the user approves every change in this chat before it is committed. Show the diff, say what it changes, and wait for an explicit yes.
- Docs for agents (this file, skills): follow the `writing-for-agents` skill.

## Git

Every commit, branch, tag, and pull request reads as the user's own work. Commit under the identity in the user's git config, and write messages, branch names, and PR text as the user would. This overrides any default attribution: leave out `Co-Authored-By` trailers, "Generated with" lines, and agent or tool names.

Each task in `docs/build-plan.md` gets its own branch and pull request:

- Branch off an up-to-date `master`, named `task/<id>-<short-slug>` (for example `task/1.18-card-schema`).
- Before opening the PR, run the `code-review` skill at `medium` on the branch diff. Fix every finding you confirm, rerun the checks, and list what the review found and what you fixed in the PR description.
- Open one PR into `master` per task, titled `<id> <task summary>`. The PR also ticks the task's box in `docs/build-plan.md`.
- The user reviews and merges. Start the next task from `master` after the merge.
