# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + Vue 3 + TypeScript, Pinia, Zod, Dexie (IndexedDB), html-to-image, Vitest + Playwright. Frontend only, no backend. Reasons for storage and layout choices are in `docs/adr/`.

## Users

The owner and their friends, making custom collectible cards for fun: jokes, gifts, home games. Casual, not professional designers. They make a handful of cards at a time, not whole curated sets, and come back occasionally rather than daily.

## Product Purpose

Let someone go from an idea ("my cat as a Fire monster with a nap attack") to a finished, good-looking card image quickly, with full control over what the card says and where everything sits on it. Success: a friend can make a card they're proud to share without instructions, and their cards are still there next time.

## Positioning

Unlike fixed-template card generators, every Element on the card face can be moved, resized, added, and removed freely, with Presets only as starting points. It runs entirely in the browser: no account and no server, and Cards stay on the user's device.

## Operating Context

- Used on a desktop or laptop browser, typically in a short session per card.
- Users bring their own Artwork (photos, drawings, AI images) from their device.
- The output is a PNG shared in chats and social media. Printing is not a goal for v1.
- Cards live in the browser's storage. A JSON Backup file moves Cards between browsers or devices and protects against browser data eviction.

## Capabilities and Constraints

- Card Kinds: Monster Card, Trainer Card (Item, Supporter, Stadium, Tool), Energy Card (Basic, Special). Terms are defined in `GLOSSARY.md`.
- Every piece of the card face is an Element with its own content: name, HP, Stage, Attacks, Abilities, Weakness, Resistance, Retreat Cost, Effect, flavor text, Artwork, plus decorations, badges, marks, icons and Pictures. Any Element can be added to or removed from any Card; the Card Kind's Preset only supplies the starting set (`docs/adr/0005`; catalogue in `docs/design/editor.md`).
- Free-form Layout editing: drag, resize, rotate, restack, remove each Element, including each Attack and Ability on its own. Presets per Card Kind.
- Theme per Card: frame color, background, typography.
- Gallery: create, duplicate, delete Cards.
- Showcase: view any Card, or a landing sample, in 3D (tilt, spin, Card back, holo shine), with Export PNG and, for samples, "Make one like this". Built last in v1 (`docs/design/showcase.md`).
- Export a Card as PNG. JSON Backup export and import.
- Desktop-first. On phones, the Gallery and content editing should work; Layout editing may be limited.
- No official Pokémon frames, symbols, logos, or artwork ship with the app (`docs/adr/0004`).
- The app does not check game rules or balance; it is a design tool.
- Product name: **StupCard Creator** (chosen 2026-12-10). The interface calls each Card a "StupCard" (Make a StupCard, Your StupCards). An informal name and domain check on 2026-12-10 found no conflicts. The intended domain, if any, is stupcard.pl, which was unregistered then (details in `docs/design/landing.md`). This is not legal clearance.

## Evidence on Hand

None yet: no Artwork, sample Cards, logo, or user feedback exists. Sample content for Presets and empty states must be written fresh, not copied from real cards.

## Product Principles

1. **Card first.** The Card is the hero of every screen; the tool around it stays out of the way.
2. **Fun beats faithful.** A great-looking, playful result matters more than replicating official card rules exactly.
3. **Freedom with a safety net.** Users can put anything anywhere, and can always undo or reset to a Preset.
4. **Your Cards are yours.** No accounts, no uploads. Data stays local, with an easy Backup.
5. **No manual needed.** A first-time friend can make and export a Card without explanation.
