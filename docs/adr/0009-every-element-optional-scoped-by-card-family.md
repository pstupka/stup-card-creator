# Every Element is optional, within its Card Family; Presets are only starting sets

Every piece of a Card's face is an Element with its own content: name, HP, an Attack, the Artwork, a banner, a Picture. Each kind of Element is designed for certain Card Families (ADR 0008), and its definition in the catalogue must declare them: `families: 'all' | FamilyId[]`. The field is required, so a new kind of Element can't ship without it. Any Element that fits a Card's Family can be added to or removed from that Card, whatever its Card Kind, and the catalogue offers only those. Card Kind only picks the sample content and which Presets are offered. A Preset is a starting set of Elements with their Placements. Removing an Element moves it to the Set-aside tray with its content kept, so nothing typed is lost by accident. Deleting for good happens only from the tray. Reset to Preset puts the Preset's Elements back with their Placements and moves every other Element to the tray. This follows "Freedom with a safety net" and ADR 0003, applied to which Elements a Card has as well as where they sit.

This supersedes ADR 0005, which let any Element go on any Card.

## Considered Options

- **Any Element on any Card, across Families** (ADR 0005, which this replaces): dropped when Card Families were planned. An Attack with an Energy Cost on a Player Card makes no sense, and the user wanted some Elements designed for the Monster Family only.
- **Scope Elements by Card Kind instead of Family:** rejected. It would hide Elements per Kind and change v1, where an HP Element on a Trainer Card is allowed.
- **Store the Family scope on every stored Element:** rejected. It's a property of the kind of Element, not of one Card's copy, and stored copies could drift from the catalogue.
- **Card Kind fixes the Elements, plus user-added "Custom Elements":** briefly adopted, then dropped. Two classes of Element made the form, the reset rules and the vocabulary harder without adding anything for users.
- **Drop Card Kind entirely** and offer Presets only: rejected. Card Kind still gives the Kind picker, its sample Cards and Trainer Subtype a meaning.
- **Separate Hide and Delete actions, or Delete only:** rejected in favour of a single Remove into the tray, so that removing an Element never destroys content.

## Consequences

- A Card's content is a list of Elements, each with its own content. It is not a fixed record per Card Kind. Adding a new kind of Element to the catalogue changes the stored schema and needs a migration.
- Elements saved in a Card don't repeat the Family scope. It's read from the catalogue.
- Pictures are user files stored with the Card and included in Backups, like Artwork.
- Within the Monster Family, an HP Element on a Trainer Card is allowed. The app checks no game rules (PRODUCT.md).
- Which v1 Elements are Monster-only and which fit all Families is listed in the Editor brief's Element catalogue.
