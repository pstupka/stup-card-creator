# Build plan

The v1 build, broken into small tasks. Each task is one branch and one pull request, small enough to finish, test and review on its own (branch and PR rules: AGENTS.md, Git). The PR ticks its own box. Work top to bottom, since later tasks assume earlier ones. Coding starts only after the user says so.

Before a task, read the docs it names. Terms come from `GLOSSARY.md`; reasons come from `docs/adr/`. Stored-schema changes need migrations only once 9.5 is done and the app is released (decided 2026-12-17; rule in AGENTS.md).

Placeholder art (grey frame, letter icons, system fonts) is fine until milestone 4 replaces it.

## Open questions (ask before the task that needs them)

- CI: decided 2026-12-11. GitHub Actions on pull requests (opened, reopened, and every push to one); a newer push to the same pull request cancels its running workflow. Jobs: Prettier, ESLint (the repo config), TypeScript, Vitest, Playwright. Super-linter was considered and dropped.
- Hosting and deploy target. Needed before the release milestone. Once chosen, check two things:
    - The host serves `index.html` for every path, so clean URLs like `/edit/:cardId` load (vue-router uses `createWebHistory`).
    - Stale tabs after a deploy. Every page except Landing is a lazy-loaded chunk with a hashed name. If the host deletes old chunks, a tab opened before the deploy gets a 404 on its next page change and the click does nothing. If so, reload on `vite:preloadError` / `router.onError` so the user lands on the new version.
- The route for a sample in the Showcase (for example `/showcase/sample/:sampleId`). Needed by 8.2.

## Translations (decided 2026-12-10)

- Library: vue-i18n.
- First visit: a Polish browser gets PL, anything else EN. The choice is saved in IndexedDB (ADR 0001). A small EN | PL switch sits in the Landing footer and in the Gallery and Editor top bars.
- Each Card stores its own Card language, set from the interface language when the Card is created and changeable in the Editor's Card section. Words the app prints on the Card face ("Weakness", "Retreat", "Stage 1") follow the Card language, not the interface language, so a Polish Card stays Polish in its PNG.
- Sample Cards and Energy Type defaults ("Fire Energy" / "Energia Ognia") are written in the Card language when they're filled in; after that it's the user's text and is never translated. Polish samples are proper Polish versions of the jokes, not word-for-word translations.
- Claude drafts the Polish copy; the user reviews each batch, starting with the terminology list (5.0).

## 0. Project setup

- [x] 0.1 Scaffold Vite + Vue 3 + TypeScript (strict mode). `yarn dev` shows an empty page.
- [x] 0.2 Add ESLint and Prettier (Vue's official configs), with package.json scripts.
- [x] 0.3 Add Vitest and one passing test. `yarn test` runs it.
- [x] 0.4 Add Playwright and one smoke test that loads `/`.
- [x] 0.5 Add vue-router with empty pages: Landing `/`, Gallery `/gallery`, Kind picker `/new`, Editor `/edit/:cardId`, Showcase `/showcase/:cardId`.
- [x] 0.6 Add Pinia, with an empty store wired into the app.
- [x] 0.7 Add the colours from `docs/design/direction.md` as CSS variables, plus a base reset.
- [x] 0.8 Trim the "Status: planning" line in AGENTS.md. `package.json` is now the source of truth for the stack.
- [x] 0.9 CI workflow (if chosen in Open questions) that runs lint, Vitest and Playwright.
- [x] 0.10 Add vue-i18n with `en` and `pl` message files. Every interface string goes through it from the first screen on; no hard-coded copy.
- [x] 0.11 Test that fails when a message key exists in one language but not the other.

## 1. Card data model (no UI)

Plain TypeScript and Valibot, fully unit-tested. Read ADRs 0002, 0003, 0006, 0007, 0008, 0009, 0010.

- [x] 1.1 Run the `codebase-design` skill on the module layout: core Card model, the Monster Family module (ADR 0008), storage, rendering. Record the boundaries it settles.
- [x] 1.2 The Family interface (ADR 0010) and the Monster Family module with its Card Kind ids, the only v1 Family. Nothing stored.
- [x] 1.3 Energy Types: the 11 stable ids, with display names in the Monster Family's own EN and PL message files, merged in through the catalogue and covered by the key-parity test.
- [x] 1.4 Layer: the four Layers in back-to-front order.
- [x] 1.5 Placement type and Valibot schema: position, size, rotation in card-relative units (ADR 0002), Layer, and on the face or in the Set-aside tray.
- [x] 1.6 Element definition type with the required `families` field, its content schema, default Layer and default size. The catalogue type and an empty catalogue (ADR 0010).
- [x] 1.7 Element content schemas: name, HP, Stage strip, flavor text, Effect, Trainer Subtype label.
- [x] 1.8 Element content schemas: Attack (name, Energy Cost as a list, damage, effect text) and Ability.
- [x] 1.9 Element content schemas: Weakness/Resistance/Retreat row, Energy Type icon, Energy cost row.
- [x] 1.10 Element content schemas: Artwork and Picture (references to stored image Blobs).
- [x] 1.11 Element content schemas: free text, built-in icon, corner sash badge.
- [x] 1.12 Element content schemas: decorations (banner, speech and thought bubbles, divider, corner flourishes, inner frame, scatter packs).
- [x] 1.13 Element content schemas: marks (rarity mark, signature, date stamp, serial number stamp) and fun extras (star rating, Dex-style line).
- [x] 1.14 Register every Element in the catalogue with its Families, as listed in the Editor brief. Test: every definition declares Families.
- [x] 1.15 Font registry with stable ids (placeholder faces until 4.3).
- [x] 1.16 Ready-made Theme type, Theme overrides type, and a placeholder default Theme with a versioned id.
- [x] 1.17 Theme resolution: Ready-made Theme plus overrides, falling back to the default for an unknown id. An override that is `undefined` counts as missing. Tests.
- [x] 1.18 Card schema v1: id, Card Kind (field `cardKind`, so `kind` alone never means it), Card title (`null` follows the first name Element), Family settings (Monster: Trainer Subtype, Basic or Special, Energy Type), Card language (`en` or `pl`), Theme reference, Element list (content and Placement), timestamps, schema version. 1.21 adds the Preset fields, and 1.29 the spot where an added Element landed.
- [x] 1.19 Read a stored Card: refuse one from a newer schema version, then validate. Tests. The migration runner (a chain of plain version-to-version functions, run before validation) waits for the first schema change after release (decided 2026-12-17).
- [x] 1.20 Drawing order: by Layer, then list order (ADR 0006). Tests.
- [x] 1.21 Preset type, and one placeholder default Preset each for Monster, Trainer and Energy Cards.
- [x] 1.22 The five sample Cards as data in EN and PL (Editor brief, including Weakness, Resistance and Retreat). Test: each passes the Card schema in both languages.
- [ ] 1.23 Create a Card from a Card Kind's sample and default Preset, in the Card language. It's a deep copy, so editing it never changes the sample. Tests.
- [ ] 1.24 Duplicate a Card: new id, and a typed Card title for the copy ("Sir Snoozles (2)"). The copy gets its own copies of its images under new Image ids, so deleting one Card never blanks the other (decided 2026-12-13). Tests.
- [ ] 1.25 Energy Type defaults: apply on pick, in the Card language; on switch, replace only values still at the old default. The Monster samples get their Energy Type's frame colour. Tests, including the "Spicy Juice" case.
- [ ] 1.26 Add an Element: the Preset's spot for that kind, or centred at default size, at the end of the list. One that lands in a free Preset slot fills that slot. Refused when the Card already has 50 Elements, counting the tray; Reset to Preset is exempt (ADR 0011). Tests.
- [ ] 1.27 Set-aside tray: remove, put back (same Layer and list position), delete for good. Tests.
- [ ] 1.28 Reset to Preset: Preset Elements back to their Placements, others to the tray, deleted Preset Elements back with the content of the sample made with that Preset. Tests.
- [ ] 1.29 Reset one Element to its Preset Placement, or to where it landed when added. Tests.

## 2. Storage and Backup

Read ADR 0001 and the Gallery brief.

- [ ] 2.1 Dexie database: Cards table and image Blob table, with a version number.
- [ ] 2.2 Card repository: save, load, list most recently edited first, delete. Tests with `fake-indexeddb`.
- [ ] 2.3 Read every loaded Card through `readCard` (1.19). Tests for a newer-version and an unreadable Card.
- [ ] 2.4 Request `navigator.storage.persist()` on the first save.
- [ ] 2.5 Turn `QuotaExceededError` into a typed storage-full error. Tests.
- [ ] 2.6 Pinia store for the open Card with debounced autosave and a saved/saving/error state.
- [ ] 2.7 Backup export: JSON with format version, Cards and embedded images. Tests.
- [ ] 2.8 Backup import: read each Card through `readCard`; invalid-file and newer-version errors. Tests.
- [ ] 2.9 Backup import conflicts: an existing Card id is added as a copy, never overwritten. Tests.
- [ ] 2.10 Save and load the interface language preference; first visit follows the browser language.

## 3. Card rendering (read-only)

One Card component used by the Editor, Gallery, Landing, Showcase and Export.

- [ ] 3.1 Card frame: fixed 63×88 aspect, scales to its container, type sizes relative to the Card.
- [ ] 3.2 Element layer: positions every Element from its Placement in drawing order (1.20).
- [ ] 3.3 Render text Elements: name, HP, Stage strip, flavor text, Effect, free text, Trainer Subtype label.
- [ ] 3.4 Render Attack and Ability, with the Energy cost row.
- [ ] 3.5 Render the Weakness/Resistance/Retreat row and the Energy Type icon (placeholder icons).
- [ ] 3.6 Render Artwork and Picture from Blobs, and the empty Artwork drop target.
- [ ] 3.7 Render the corner sash, the built-in icon and the marks.
- [ ] 3.8 Render decorations and scatter packs. Each scatter pack draws one fixed pattern, so a Card looks the same on every render (decided 2026-12-14).
- [ ] 3.9 Render the star rating and the Dex-style line.
- [ ] 3.10 Apply the resolved Theme: frame and background fills (solid, or a placeholder holographic), font.
- [ ] 3.11 Overflow mark on text that doesn't fit, never silent clipping.
- [ ] 3.13 Words printed on the Card face come from the message files, in the Card language, not the interface language.
- [ ] 3.12 Playwright screenshot test of the five sample Cards.

## 4. Art and type, from sketches (`impeccable`)

Each pick is the user's, from rendered sketches. Nothing official (ADR 0004).

- [ ] 4.1 Sketch the original Card frame; the user picks one; build it into 3.1.
- [ ] 4.2 Sketch the icon family style; the user picks one.
- [ ] 4.3 Pick the 4 Card fonts from sketches; bundle them as self-hosted files (no CDN). Fill the font registry.
- [ ] 4.4 Pick the interface typeface; bundle it.
- [ ] 4.5 Draw the 11 Energy Type icons in the chosen style.
- [ ] 4.6 Draw the marks of the nine Rarities (Editor brief) and the built-in icon set.
- [ ] 4.7 Sketch the v1 Ready-made Themes; the user picks the set; add them with versioned ids. Sketch the holographic fill too. Test: each shipped id keeps its exact values.
- [ ] 4.8 Draw the five sample Artworks in the cut-paper style (`impeccable-asset-producer`).

## 5. Editor

Read `docs/design/editor.md` and `direction.md`. Each UI task goes through `impeccable`.

Shell:
- [ ] 5.0 Polish interface terminology list (StupCard, Gallery, Editor, Layout mode, Set-aside tray…), agreed with the user before PL copy is written. Kept beside `GLOSSARY.md`.
- [ ] 5.1 Kind picker: the three sample Cards on the mat; a click creates the Card and opens the Editor. The samples follow the interface language.
- [ ] 5.2 Editor page frame: top bar, form panel on the left, the mat with the Card scaled to fit.
- [ ] 5.3 Top bar buttons, icon over label, with Export PNG as the tangerine block (not wired yet).
- [ ] 5.4 Undo/Redo history in the store, with toolbar buttons and keyboard shortcuts. Tests.
- [ ] 5.5 Content | Layout switch.

Content mode:
- [ ] 5.6 Card section: Trainer Subtype and Basic/Special segmented controls.
- [ ] 5.6b Card section: Card language control (EN, PL). Changing it re-renders the printed words, and replaces sample and default text only where it's still unchanged.
- [ ] 5.7 Card section: Energy Type picker, applying Energy Type defaults (1.25).
- [ ] 5.8 Element section shell: title, Remove, Layer control.
- [ ] 5.9 Section forms: name, HP, Stage.
- [ ] 5.10 Section form: Attack, with the one-type Energy Cost picker (type and count 0 to 5).
- [ ] 5.11 Section forms: Ability, and the Weakness/Resistance/Retreat row.
- [ ] 5.12 Section forms: flavor text, Effect, free text, with the content ranges from the brief.
- [ ] 5.13 Artwork upload: file picker and drop on the Card, with loading, unsupported and oversized states.
- [ ] 5.14 Section forms: Picture, badge, decorations, marks, fun extras.
- [ ] 5.15 Drag sections to reorder (restacks within a Layer).
- [ ] 5.16 Clicking an Element on the Card scrolls to its section and focuses the first field.
- [ ] 5.17 Element catalogue popover (Add), offering only Elements that fit the Card's Family. Disabled at 50 Elements, with the note from the Editor brief.
- [ ] 5.18 "Set aside (n)" group in the form, with Put back and Delete.
- [ ] 5.19 Theme popover: Ready-made Themes, then frame, background (each a colour or holographic) and font pickers.
- [ ] 5.20 Reset to Preset in the top bar, undoable.

Layout mode:
- [ ] 5.21 The mat's grid lights up (instant under reduced motion); the form dims.
- [ ] 5.22 Select an Element; Esc clears it; the selection colour.
- [ ] 5.23 Drag to move.
- [ ] 5.24 Resize handles.
- [ ] 5.25 Rotate handle with the "Tilted 3° left" hint.
- [ ] 5.26 Snap to the grid; Alt or Option moves freely.
- [ ] 5.27 Snap to other Elements' edges and centres, with guide lines and the "Centred" labels.
- [ ] 5.28 Floating bar: Remove and Reset (this Element).
- [ ] 5.29 Set-aside tray on the mat: put back, delete for good.
- [ ] 5.30 Highlight the Selection's section, with the off-screen "↑ Name" marker.
- [ ] 5.31 Keyboard: focusable Elements, arrow-key nudge, shortcuts for the floating bar.

Finishing:
- [ ] 5.32 Export PNG with html-to-image: the Card node only, fonts embedded; in progress, done and failed states.
- [ ] 5.33 Test: the exported PNG has no grid, Selection, handles or tray.
- [ ] 5.34 "Saved on this device" indicator and the storage-full error.
- [ ] 5.35 Phones: form stacked under the Card; simplified Layout mode (tap, drag, Remove, Reset).
- [ ] 5.36 Playwright: a first-timer picks a Kind, edits the sample, moves an Element and exports.
- [ ] 5.37 Write `DESIGN.md` from the finished Editor (`impeccable-documenter`).
- [ ] 5.38 EN | PL switch in the Landing footer and the Gallery and Editor top bars. Switching updates the interface at once, without a reload.
- [ ] 5.39 Check every Editor screen in PL: longer Polish labels must not break the top bar or the form.

## 6. Gallery

Read `docs/design/gallery.md`.

- [ ] 6.1 Gallery page: all Cards on the mat, most recently edited first; a click opens the Editor.
- [ ] 6.2 Top bar: Home, New StupCard, Export Backup, Import Backup.
- [ ] 6.3 Empty state: ghost Card outline, "Make your first StupCard", Import Backup.
- [ ] 6.4 Loading skeletons.
- [ ] 6.5 Quick actions on hover and focus, plus a menu button for keyboard and touch.
- [ ] 6.6 Duplicate.
- [ ] 6.7 Delete with an Undo toast.
- [ ] 6.8 Export PNG from the Gallery.
- [ ] 6.9 Backup export states: in progress, done.
- [ ] 6.10 Backup import states: in progress, Cards-added count, invalid file, newer version.
- [ ] 6.11 Phones: two Cards across.
- [ ] 6.12 Playwright: export a Backup, clear storage, import it, Cards are back.

## 7. Landing page

Read `docs/design/landing.md`. The layout is locked; don't rerun concepts.

- [ ] 7.1 Top bar: wordmark, and "Your StupCards (n)" when Cards exist.
- [ ] 7.2 Headline with the tilted "card." sticker, and the summary line.
- [ ] 7.3 Card row: the five sample Cards, slightly tilted, tilting on hover. The samples follow the interface language.
- [ ] 7.4 "Who's next?" slot, leading to the Kind picker.
- [ ] 7.5 Footer line.
- [ ] 7.6 Responsive layout; both actions stay in the first viewport.
- [ ] 7.7 Playwright: Landing to Kind picker, and to the Gallery.
- [ ] 7.8 Polish Landing copy (headline, "card." sticker, summary, footer), reviewed by the user. Check the sticker still works with the Polish word.
- [ ] 7.9 Set `<html lang>` and the page title per language.

## 8. Showcase

Read `docs/design/showcase.md`.

- [ ] 8.1 Run `impeccable shape` for the Showcase (the brief requires it before building).
- [ ] 8.2 Showcase routes for a Card and for a sample; Close and browser Back return to the entry point.
- [ ] 8.3 3D Card with front and back faces.
- [ ] 8.4 Hover tilts the Card toward the pointer.
- [ ] 8.5 Drag spins it; it settles back on release. No idle spin.
- [ ] 8.6 Sketch and build the shared Card back design.
- [ ] 8.7 Holo shine that follows the tilt.
- [ ] 8.8 Reduced-motion behaviour.
- [ ] 8.9 Export PNG (the flat front, no shine).
- [ ] 8.10 "Make one like this" for samples: copy the sample, open the Editor.
- [ ] 8.11 Entry points: Landing sample click, Gallery "View in 3D", Editor "3D" button.
- [ ] 8.12 Returning from the Showcase restores the Editor's mode, Selection and Undo history.
- [ ] 8.13 Playwright: open from each entry point and return.

## 9. Before release

- [ ] 9.1 Accessibility and polish pass with `impeccable` (audit, harden).
- [ ] 9.2 Check storage on Safari, including the persist request and eviction warning copy.
- [ ] 9.3 Deploy to the hosting picked in Open questions.
- [ ] 9.4 Formal EUIPO and UPRP trademark search before any public launch (Landing brief).
- [ ] 9.5 Full PL copy review by the user across every screen and state.
- [ ] 9.6 At release, save a frozen v1 Card as a test fixture (ADR 0010). Every later migration is tested against it.
