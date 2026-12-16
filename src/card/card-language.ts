// The languages a Card's own printed words ("Weakness") can be in, chosen per Card. Kept apart
// from the Interface language list: `card/` imports nothing from i18n (ADR 0010), and Cards
// store these ids, so dropping one needs a migration.
export const cardLanguages = ["en", "pl"] as const;

export type CardLanguage = (typeof cardLanguages)[number];
