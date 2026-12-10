# Card Families sit above Card Kinds

Cards are grouped into Card Families. Each Family has its own Card Kinds, sample Cards, Presets and Family-specific Elements. Today's Monster, Trainer and Energy Kinds make up the Monster Family. Energy Types, Weakness, Resistance and Retreat Cost belong to that Family only. A Sports Family (Player Card, Team Card, one generic Family for every sport) is planned for v4 (PRODUCT.md Roadmap). A Card's Family is chosen when it's created and never changes.

## Considered Options

- **Flat: a new Family's cards as extra Card Kinds** ("Sports Card" next to Monster, Trainer and Energy): rejected. A sports set has its own sub-kinds, and Energy Types mean nothing on it.
- **Store a Family id on every Card from v1:** rejected. v1 has only one Family, and a Zod migration that sets every existing Card to the Monster Family is cheap when the Sports Family arrives.
- **Let a Card switch Family:** rejected. Elements are scoped by Family (ADR 0009), so switching would strand Elements that don't fit the new Family.

## Consequences

- v1 stores no Family. The Sports Family ships with a migration that adds the Family to every Card, set to Monster.
- v1 code keeps everything Monster-specific (Energy Types, Weakness, Resistance, Retreat Cost, Stage, Trainer Subtype) behind one module boundary, so a second Family plugs in beside it. The `codebase-design` pass during the build sets that boundary.
- ADR 0004 covers every Family: no official card designs, and for sports no real league, team or brand logos and no recognisable official sports-card frames. What users put in their own Artwork and Pictures is their business.
- Ready-made Themes are one shared pool (ADR 0007). Each Family lists its own suggestions first.
