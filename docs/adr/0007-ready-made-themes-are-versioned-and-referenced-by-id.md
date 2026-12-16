# Ready-made Themes are versioned and referenced by id

A Card stores the id of its Ready-made Theme plus only the Theme values the user changed: frame color, background and font. It doesn't store a copy of the Theme's values. A Ready-made Theme never changes once it ships. Its id carries a version (`sunset-v1`), and a redesign ships as a new id (`sunset-v2`). Old versions stay in the app for good, hidden from the Theme picker, so a Card made with them looks the same years later. Font ids never change either, for the same reason.

## Considered Options

- **Copy the Theme's values into each Card:** rejected by the user. Every Card would repeat the same values, and it would no longer be clear which Ready-made Theme a Card came from.
- **One unversioned id per Ready-made Theme:** rejected, because improving a Theme would silently restyle every Card already made with it.

## Consequences

- The app's code must keep every Ready-made Theme and font it has ever shipped. Removing one is a breaking change to stored data and needs a migration.
- A Card that names an unknown Theme id falls back to the default Ready-made Theme and keeps its own overrides. The same happens on import, with a Backup from a newer version of the app.
- Energy Type defaults set the frame color as an override, not by switching the Ready-made Theme.
- The frame and the background are each stored as a fill with its type: solid or holographic (decided 2026-12-16). Where this ADR says "frame color", read the frame's fill; Energy Type defaults set a solid one.
