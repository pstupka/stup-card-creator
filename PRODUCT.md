# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + Vue 3 + TypeScript, Pinia, vue-router, vue-i18n, Valibot, Dexie (IndexedDB), html-to-image, Vitest + Playwright. Frontend only, no backend. Reasons for storage and layout choices are in `docs/adr/`.

## Users

The owner and their friends, making custom collectible cards for fun: jokes, gifts, home games. Casual, not professional designers. They make a handful of cards at a time, not whole curated sets, and come back occasionally rather than daily.

## Product Purpose

Let someone go from an idea ("my cat as a Fire monster with a nap attack") to a finished, good-looking card image quickly, with full control over what the card says and where everything sits on it. Success: a friend can make a card they're proud to share without instructions, and their cards are still there next time. Monster cards come first. Other Card Families, starting with sports cards in v4, come later (`docs/adr/0008`). v1's copy talks only about monster cards, with no "coming soon" teasers.

## Positioning

Unlike fixed-template card generators, every Element on the card face can be moved, resized, added, and removed freely, with Presets only as starting points. It runs entirely in the browser: no account and no server, and Cards stay on the user's device.

## Operating Context

- Used on a desktop or laptop browser, typically in a short session per card.
- Users bring their own Artwork (photos, drawings, AI images) from their device.
- The output is a PNG shared in chats and social media. Printing is not a goal for v1.
- Cards live in the browser's storage. A JSON Backup file moves Cards between browsers or devices and protects against browser data eviction.

## Capabilities and Constraints

- Card Kinds: Monster Card, Trainer Card (Item, Supporter, Stadium, Tool), Energy Card (Basic, Special). Terms are defined in `GLOSSARY.md`.
- Every piece of the card face is an Element with its own content: name, HP, Stage, Attacks, Abilities, Weakness, Resistance, Retreat Cost, Effect, flavor text, Artwork, plus decorations, badges, marks, icons and Pictures. Any Element that fits the Card's Family can be added to or removed from it; the Card Kind's Preset only supplies the starting set (`docs/adr/0009`; catalogue in `docs/design/editor.md`).
- Free-form Layout editing: drag, resize, rotate, restack, remove each Element, including each Attack and Ability on its own. Presets per Card Kind.
- A Card holds up to 50 Elements, counting the Set-aside tray (`docs/design/editor.md`).
- Theme per Card: frame fill, background fill, Card font.
- Gallery: create, duplicate, delete Cards.
- Showcase: view any Card, or a landing sample, in 3D (tilt, spin, Card back, holo shine), with Export PNG and, for samples, "Make one like this". Built last in v1 (`docs/design/showcase.md`).
- Export a Card as PNG. JSON Backup export and import.
- The interface is in English and Polish in v1 (decided 2026-12-10). Only these two languages for now. What the user writes on a Card is never translated. Each Card has its own Card language, which sets the words the app prints on its face (details in `docs/build-plan.md`, Translations).
- Desktop-first. On phones, the Gallery and content editing should work; Layout editing may be limited.
- No official Pokémon frames, symbols, logos, or artwork ship with the app (`docs/adr/0004`).
- The app does not check game rules or balance; it is a design tool.
- Product name: **StupCard Creator** (chosen 2026-12-10). The interface calls each Card a "StupCard" (Make a StupCard, Your StupCards). An informal name and domain check on 2026-12-10 found no conflicts. The intended domain, if any, is stupcard.pl, which was unregistered then (details in `docs/design/landing.md`). This is not legal clearance.

## Roadmap

Decided 2026-12-10.

- **v2:**
  - The exported PNG also carries the Card's data, and optionally its original Artwork, in PNG text chunks. Dropping that PNG into the app reopens the Card, in the Editor or the Showcase. Chat apps that re-compress images strip the data, leaving a plain picture, which is acceptable. The embedded data is stored data: it needs migrations like any stored schema, and an ADR before it's built. v1 doesn't need to prepare for it beyond keeping the Card schema versioned.
  - An editable Card back (`docs/design/showcase.md`).
  - Mixed Energy Costs (several Energy Types in one cost). v1 already stores costs as lists.
  - A per-Card holo shine toggle, at lowest priority.
- **v3:** in the Showcase on phones, the Card follows the device's motion sensor.
- **Later, no version set (2026-12-16):** gradient fills for a Card's frame and background. v1 has solid and holographic fills.
- **Parked (2026-12-11):** saving a Card's Layout as the user's own Preset. It needs its own glossary entry and an ADR, since ADR 0009 keeps every Element in one class and Presets in the catalogue. Each Element's home Placement (Reset this Element) is the natural hook.
- **v4:** a Sports Card Family (`docs/adr/0008`).
  - Card Kinds: Player Card (a person with stats) and Team Card (a team photo with a roster or record). Checklist and highlight cards are parked; a highlight card is a Player Card with a different Preset.
  - One generic Family for every sport. The sport is content: the user types the team, position and stat labels. Presets ship sample stats for one or two sports.
  - Sports-only Elements: team name, position, jersey number, season, stats table (label and value rows, optionally several season columns), Rookie badge. It reuses the all-Family Elements, such as the signature as an autograph, the corner sash, and the serial number stamp.
  - Ready-made Themes stay one shared pool, and the Sports Family lists sporty ones first.
  - The Kind picker gets a Family switch above the sample Cards, starting on Monster. The Landing page and Gallery changes are designed then.
  - No real league, team or brand logos and no official sports-card designs ship (`docs/adr/0004`).

## Evidence on Hand

None yet: no Artwork, sample Cards, logo, or user feedback exists. Sample content for Presets and empty states must be written fresh, not copied from real cards.

## Product Principles

1. **Card first.** The Card is the hero of every screen; the tool around it stays out of the way.
2. **Fun beats faithful.** A great-looking, playful result matters more than replicating official card rules exactly.
3. **Freedom with a safety net.** Users can put anything anywhere, and can always undo or reset to a Preset.
4. **Your Cards are yours.** No accounts, no uploads. Data stays local, with an easy Backup.
5. **No manual needed.** A first-time friend can make and export a Card without explanation.
