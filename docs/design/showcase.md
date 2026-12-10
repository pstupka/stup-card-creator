# Showcase brief

Agreed with the user on 2026-12-10. It hasn't been through `impeccable shape` yet: run that before building. Visual direction: [direction.md](direction.md).

## Job

The Showcase is a page for admiring one StupCard as a physical object. The user can tilt it and spin it in 3D, see its back, and watch a holo shine move across it. It's the "show it off" moment, for the maker and for friends watching. No editing happens here.

## Entry points

- **Landing page:** clicking a sample Card in the hero ([landing.md](landing.md)).
- **Gallery:** a "View in 3D" quick action on each Card ([gallery.md](gallery.md)).
- **Editor:** a "3D" top-bar button that previews the Card being edited ([editor.md](editor.md)). Closing it returns to the Editor exactly as it was.

## Content

- **The Card:** large and centred on the mat. On hover it tilts toward the pointer. Dragging spins it, and it settles back when released. There is no idle spin.
- **Card back:** spinning the Card shows an original StupCard back design (`docs/adr/0004`). In v1 the app draws it, every Card shares the same design, and nothing about it is stored. The back doesn't follow the Card's Theme.
- **Holo shine:** a foil-like sheen that follows the tilt. In v1 it's always on and nothing is stored. It's never drawn in the Editor, and the exported PNG has none.
- **Make one like this:** for sample Cards only. It starts a new Card copied from the sample and opens it in the Editor, skipping the Kind picker.
- **Export PNG:** the same Export as in the Editor. It exports the flat front of the Card, never the 3D view.

## Navigation

The Showcase is its own page with its own URL. Close and the browser's Back button both return to the entry point. The Editor comes back with its mode, Selection and Undo history intact.

## Scope

v1, built last: after the Editor, Gallery and Landing page. Until the Showcase exists, clicking a sample Card on the Landing page does nothing beyond a hover tilt.

## Later versions

- **v2:** an editable Card back, and a per-Card shine toggle (lowest priority). When the toggle arrives, existing Cards migrate to "on". Whether a static shine appears in the exported PNG is decided with the toggle.
- **v3:** on phones, the Card follows the device's motion sensor.

## Open decisions

- The Card back's design itself, drawn from sketches when the Showcase is built.
