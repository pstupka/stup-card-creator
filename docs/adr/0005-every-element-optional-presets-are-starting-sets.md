# Every Element is optional; Presets are only starting sets

Every piece of a Card's face is an Element with its own content: name, HP, an Attack, the Artwork, a banner, a Picture. Any Element can be added to or removed from any Card, whatever its Card Kind. Card Kind only picks the sample content and which Presets are offered. A Preset is a starting set of Elements with their Placements. Removing an Element moves it to the Set-aside tray with its content kept, so nothing typed is lost by accident. Deleting for good happens only from the tray. Reset to Preset puts the Preset's Elements back with their Placements and moves every other Element to the tray. This follows "Freedom with a safety net" and ADR 0003, applied to which Elements a Card has as well as where they sit.

## Considered Options

- **Card Kind fixes the Elements, plus user-added "Custom Elements":** briefly adopted, then dropped. Two classes of Element made the form, the reset rules and the vocabulary harder without adding anything for users.
- **Drop Card Kind entirely** and offer Presets only: rejected. Card Kind still gives the Kind picker, its sample Cards and Trainer Subtype a meaning.
- **Separate Hide and Delete actions, or Delete only:** rejected in favour of a single Remove into the tray, so that removing an Element never destroys content.
- **Build later:** rejected. The stored schema doesn't exist yet, so this is cheap now and would need a migration after v1.

## Consequences

- A Card's content is a list of Elements, each with its own content. It is no longer a fixed record per Card Kind. Adding a new kind of Element to the catalogue changes the stored schema and needs a migration.
- Pictures are user files stored with the Card and included in Backups, like Artwork.
- An HP Element on a Trainer Card is allowed. The app checks no game rules (PRODUCT.md).
