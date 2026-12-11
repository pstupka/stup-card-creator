# Module layout: a core Card model that knows no Card Family

ADR 0008 asks for everything Monster-specific to sit behind one module boundary, so a second Card Family can plug in beside it. We split `src/` so the core Card model never names a Family, and each kind of Element keeps all its code in one folder:

```
src/
  card/              core model: Placement, Layer, drawing order, Theme resolution,
                     the Element definition and catalogue types, Card operations,
                     migrations and reading a stored Card
  elements/          Element kinds that fit every Family (name, Artwork, Picture, banner…),
                     one folder each: definition, view, Editor section
  families/monster/  Card Kinds, Energy Types and their defaults, Monster-only Elements,
                     Presets, sample Cards, Family settings, Monster message files (EN, PL)
  catalogue.ts       joins card/, elements/ and families/ into the app's catalogue
  storage/           Dexie, the Card repository, Backup
  render/            the read-only Card view
  pages/ stores/ router/ i18n/ styles/   the app shell
```

Import rules:

- `card/` imports nothing else from the app. It names no Family: Family ids are a type parameter that the catalogue fills in.
- `elements/` imports only `card/`.
- `families/*` imports `card/` and the public entry of an Element folder (`elements/<kind>/index.ts`), never another Family.
- `catalogue.ts` is the only file that imports a Family. `storage/`, `render/`, `i18n/` and the app shell reach Family code through the catalogue.

The Family interface stays small: its Card Kinds, its Element definitions, its Presets, a sample Card per Card Kind and Card language, the schema of its Family settings, and its message files. It has one implementation (Monster) until the Sports Family arrives. That single implementation is deliberate, because ADR 0008 requires the boundary now.

The catalogue is an ordinary argument, not a global. The Card schema is built from it (each Element definition brings its content schema, each Family its Family settings schema), and the Card operations that need Presets or samples (create, add an Element, Reset to Preset) take it as a parameter. That way `card/` never names an Attack or an Energy Type, and tests can pass a small catalogue of their own.

A Card stores its Family settings under a key that doesn't name the Family (`familySettings`), so v1 still stores no Family (ADR 0008). The Family-specific words printed on the Card face, such as "Weakness" and the Energy Type names, live in the Family's own message files. The catalogue merges them into the app's messages, and the key-parity test covers them too.

## Considered Options

- **Folders by technical layer** (`model/`, `render/`, `editor/`, each with a file per Element kind): rejected. Monster code would be spread across three folders, and ADR 0008's single boundary would blur. With a folder per Element kind, adding or changing one touches one folder.
- **Family settings stored flat on the Card** (`energyType`, `subtype` beside `id` and `kind`): rejected. The core schema would name Monster fields, and the migration that adds the Sports Family would have to sort out which fields belong to which Family. In one nested object, that migration only adds the Family.
- **Family settings under the Family's own key** (`monster: {...}`): rejected, because the key would store the Family in v1, which ADR 0008 rules out.

## Consequences

- Images are the one dependency with two implementations. The Card view takes an image source: Blobs from IndexedDB for user Artwork and Pictures, and bundled files for the sample Cards' Artwork.
- All stored Cards, from IndexedDB and from Backups alike, are read through one function that migrates them from their schema version to the current one, then validates them. A migrated Card is written back on its next save.
- A Backup whose schema version is newer than the app knows is refused, since it can't be migrated. A Backup from a newer app with the same schema version imports as usual, and unknown Theme ids fall back as ADR 0007 says.
- A frozen v1 Card fixture is kept for good, and every later migration is tested against it as well as against the previous version.
