# Showcase brief

Agreed with the user on 2026-12-10. It hasn't been through `impeccable shape` yet: run that before building. Visual direction: [direction.md](direction.md).

## Job

The Showcase is a page for admiring one StupCard as a physical object. The user can tilt it and spin it in 3D, see its back, and watch a holo shine move across it. It's the "show it off" moment, for the maker and for friends watching. No editing happens here.

## Entry points

- **Landing page:** clicking a sample Card in the hero ([landing.md](landing.md)).
- **Gallery:** a "View in 3D" quick action on each Card ([gallery.md](gallery.md)).
- **Editor:** a "3D" top-bar button that previews the Card being edited ([editor.md](editor.md)). Closing it returns to the Editor exactly as it was.

## Content

- **The Card:** large and centred on the mat. Dragging tilts and spins it, and it settles back when released.
- **Card back:** spinning the Card shows an original StupCard back design (`docs/adr/0004`).
- **Holo shine:** a foil-like sheen that follows the tilt.
- **Make one like this:** for sample Cards only. It starts a new Card copied from the sample and opens it in the Editor, skipping the Kind picker.
- **Export PNG:** the same Export as in the Editor. It exports the flat front of the Card, never the 3D view.

## Scope

v1, built last: after the Editor, Gallery and Landing page. Until the Showcase exists, clicking a sample Card on the Landing page does nothing beyond a hover tilt.

## Open decisions

- Whether every Card shares one Card back design, or the back follows the Card's Theme.
- Whether the holo shine is always on, or a per-Card choice (part of the Theme), and whether a static version of it appears in the exported PNG.
- How the Card moves: drag only, a slow idle spin, or tilt to follow the pointer. Also whether phones use the device's motion sensor.
- The page's back and close behaviour for each entry point.
