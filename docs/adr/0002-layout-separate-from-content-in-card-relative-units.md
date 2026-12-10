# Layout is stored apart from content, in card-relative units

A Card's content (name, Attacks, Abilities…) and its Layout (one Placement per Element) are separate parts of the data model. Content forms never touch Placements, and dragging never touches content. Placements are stored as percentages of the card face (fixed 63×88 aspect ratio), never pixels, so the same Layout renders identically in the Editor, Gallery thumbnails, and PNG Export at any resolution. Font sizes scale with the card for the same reason.

## Consequences

- Reset-to-Preset and Presets themselves are just Layout swaps that leave content intact. Elements the Preset doesn't include go to the Set-aside tray with their content (ADR 0009).
- Persisted Layouts are part of the stored schema: changing the unit or shape needs a migration.
