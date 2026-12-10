---
version: 1
slug: "landing"
primary_target: "landing"
related_targets: ["docs/design/landing.md"]
---

# Landing surface brief

Scope: the Landing page at `/`. Mode: Persuade. Product brief: `docs/design/landing.md`. Shared world (locked): `docs/design/direction.md`.

Audience and job: a first-time friend with a link must see in seconds what this makes and want to try it; a returning user must reach their Cards in one click. Primary action "Make a StupCard" (to the Kind picker); secondary "Your StupCards (n)" (to the Gallery). Proof is the five sample StupCards, never claims or numbers.

Locked sketch: `.impeccable/mocks/decision/landing-t-glass.html` (chosen 2026-12-10, round 5). Build path: code-led.

## Direction contract

THESIS: The sample Cards are the pitch. A row of freshly cut StupCards on the mat ends in an empty Card slot asking "Who's next?". It refuses the SaaS hero with a button and feature grid.

OWN-WORLD: Green cutting mat (#2f6b4f) with mint grid on a graphite (#2a2724) desk. Mint-white (#e4efe8) Rubik-weight display type. Tangerine (#ff7a1a) only on the wordmark, the letters of "card.", and the action's edge and icon. A tilted graphite sticker carries "card.". Cards sit whole on the mat, slightly askew, with soft shadows.

STORY: The visitor sees the funny samples, gets that anyone they know can become a card, and makes one through the Who's next? slot. Returning users click Your StupCards in the top bar.

FIRST VIEWPORT: Graphite top bar: wordmark left, icon-over-label "Your StupCards (n)" right. Mat fills the rest. Top-left: a two-line headline "Everyone you know / deserves a card." about 92px, with "card." on a −2.5° graphite sticker in tangerine letters. Below it a 22px summary. Bottom: the five sample Cards in a row at about 200×276, each tilted ±2°. The sixth slot is the primary action: a see-through graphite blank Card with a solid tangerine border, tangerine card-plus icon, "Who's next?" and "Make a StupCard". A one-line footer under the row: "No account. Your StupCards stay on this device."

FORM: "Who's next?" (the fresh Card row with an empty slot), position 1 of the dealt hand (list index 3). seed:e02c0eed5bbeb1c9

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- Sample Card artwork is drawn during the build (cut-paper/sticker style).
- Behaviour on phones: the Card row needs a responsive arrangement; the slot must stay in the first viewport.
