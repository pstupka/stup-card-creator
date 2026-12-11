# The stored schema rejects only data the app can't read; product limits live in the Editor

Every stored Card is validated each time it's read, from IndexedDB or a Backup (ADR 0010). A rule there that a valid Card can later break locks the user out of their Card. Lowering a limit, or changing a Preset that a limit is computed from, would do that to Cards that were fine when saved, and the only migration that could fix them would delete Elements, which ADR 0009 rules out. So the stored schema checks shape and types only: finite numbers, positive sizes, known ids. Product limits, such as how many Elements a Card may have or where an Element may be dragged, are enforced by the Card operations and the Editor, and can change in any version without making a stored Card invalid.

## Considered Options

- **A 50-Element maximum in the Card schema:** rejected. A later, lower limit would make existing Cards fail to load.
- **A maximum of 50 plus the largest Preset's size, computed from the catalogue:** rejected for the same reason: a smaller Preset would lower it.
- **A schema rule that keeps part of every Element on the card face:** rejected. One Element's position would reject the whole Card, and the Editor lets a drag go anywhere anyway.

## Consequences

- A Card can hold more Elements than the Editor's current limit, after Reset to Preset or after the limit drops. It opens and works as usual; Add Element stays disabled until the user deletes Elements from the Set-aside tray.
- A sanity ceiling against corrupt or hostile Backups is allowed if one is ever needed, but only ever raised, never lowered.
