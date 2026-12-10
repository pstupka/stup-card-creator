# Visual direction: Craft Cutting Mat

The user chose this direction on 2026-12-10 through `impeccable shape editor`. Every surface (Landing, Gallery, Editor) shares it. `DESIGN.md` gets written from the first finished build. Until then, this file is the reference.

## World

A craft table at night. Cards are made on a green self-healing cutting mat, and the tool around them is a warm graphite desk the mat and Card glow out of.

| Role | Colour |
|---|---|
| Mat | `#2f6b4f` green |
| Grid lines | `#bfe4cd` pale mint (fine sub-grid at low opacity) |
| Shell background | `#2a2724` warm graphite |
| Panels and form sections | `#34302c` (borders `#47413a`) |
| Ink (text) | `#e4efe8` mint-white; secondary `#9fb3a6` |
| Selection | `#7fd1ff` sky blue, reserved for selection, guides and alignment hints |
| Primary action (Export PNG) | tangerine `#ff7a1a` with dark text `#241406`. White text on it fails WCAG AA. |

**To revise during UI design:** secondary ink `#9fb3a6` on the mat `#2f6b4f` is 2.8:1, below WCAG AA (4.5:1 for body text). Until then it is used on the shell and panels only (5.9:1 or better). Pick a lighter secondary ink for the mat, or keep secondary text off it, and record the choice here.

Rejected options, so nobody tries them again:
- Warmer mat colours (olive, walnut, coral). The green mat stays.
- A kraft-paper shell, which was chosen first and then dropped.
- Warm paper, stone grey and clean white shells.
- Cream text, and the original yellow grid.
- Outlined, grouped-tray and pill-shaped top-bar buttons.

## Rules

- The world contributes only type, palette, density and one signature move. Navigation and controls stay standard web components.
- **Signature move:** in the Editor's Layout mode, the mat's grid lights up across the whole mat, from its top-left corner and not aligned to the Card. One major line is 10 card units at the current zoom. There are no ruler numbers (decided in the Layout prototype, 2026-12-10). Everywhere else the mat stays quiet.
- Selection has one reserved colour, used for nothing else.
- Cards always sit on the mat as whole Cards, laid edge to edge, never inside tile or card-shell chrome.
- **Top bar:** each action is an icon with a small label under it (Undo, Redo, Reset to Preset, Add, Theme, 3D). Export PNG is a tangerine block using the same icon-over-label layout, so it reads as part of the bar but is clearly the main action. Small labels stay at 12px or larger.
- **Type:** one workhorse UI family. The face is chosen at build time.
- **Accent restraint:** keep the tangerine warm, never neon, and use no glows. A dark UI with a neon accent drifts into the "gamer" look, which this direction refuses.
- **Motion:** transitions of 150 to 250 ms on working screens. The grid fade is the one choreographed moment, and it's instant under reduced motion.

## Provenance

- **Roll:** Impeccable's Pick (ranked 1 on the grounded list). The roll had assigned Card-Shop Glass Case. Seed reference `seed:fc70fb4821ec75ad`. Build path: code-led.
- **Sketches:** `.impeccable/surfaces/editor-final.html` is the current reference: the Editor in Layout mode with the final colours and top bar. It predates the Layout prototype, so where they differ, `editor.md` wins (no ruler numbers, no Forward/Back). The earlier sketches in `.impeccable/mocks/decision/` are superseded and stay local.
