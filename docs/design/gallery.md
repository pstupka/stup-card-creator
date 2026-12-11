# Gallery brief

Shaped on 2026-12-10 and confirmed by the user. Visual direction: [direction.md](direction.md).

## Job

This is a working screen: the user is there to get a task done. Returning users come here to find a Card, open it, copy it, export it, or move their Cards to another device. It's reached from the Landing page ("Your StupCards") and from the Editor's "← Gallery".

## Content and layout

- **Cards:** all Cards shown as whole Cards laid edge to edge on the green mat, most recently edited first. Clicking a Card opens it in the Editor. Expect a handful of Cards, sometimes 20 to 30. No sorting or filtering in v1.
- **Top bar:**
  - Home (Landing).
  - "New StupCard", the primary action, which leads to the Kind picker ([editor.md](editor.md)).
  - Backup: "Export Backup" and "Import Backup".
- **Per-Card quick actions:** View in 3D (opens the Showcase, [showcase.md](showcase.md)), Duplicate, Delete and Export PNG. They appear on hover or focus, with a menu button for keyboard and touch users. Delete is undoable through a toast, not confirmed with a dialog.

## States

- **Empty (no Cards):** teach instead of saying "nothing here". Show a ghost Card outline on the mat with "Make your first StupCard", plus "Import Backup" for someone moving to a new device.
- **Loading:** skeleton Card outlines.
- **A Card with no Artwork:** it still renders as a Card.
- **Backup import:** in progress, succeeded (with a count of Cards added), an invalid file, and a file from a newer app version.
- **Backup export:** in progress and done. Exporting a PNG from a Card works the same as in the Editor.
- **Storage full:** an error state.
- **Phones:** the Gallery is fully usable, two Cards across.

## Constraints

- The Backup format and storage follow `docs/adr/0001`. Importing data from an older version goes through migrations, checked with Valibot schemas.

## Open decisions

None. Settled 2026-12-10:

- **Import conflicts:** when a Backup holds a Card that already exists, both are kept. The imported one is added as a copy ("Sir Snoozles (2)"), and nothing is ever overwritten.
- **Names:** the Card face only, with no label under each Card. The Card title is used in the hover and focus actions and as the accessible label.
