// The Card fonts, in the order the font picker shows them. Cards and Ready-made Themes store these
// ids. Once Cards are saved, an id may be added with a new schema version, since an older app can't
// read it, but never renamed or dropped without a migration (ADR 0007). They name no style, because
// the real faces aren't picked until task 4.3.
export const cardFontIds = ["card-font-1", "card-font-2", "card-font-3", "card-font-4"] as const;

export type CardFontId = (typeof cardFontIds)[number];

export interface CardFont {
    // The CSS font-family value the Card face is drawn with.
    readonly fontFamily: string;
}

// Placeholder system faces, one of each generic style so they mostly look different. Task 4.3
// replaces them with bundled fonts. From then on an id keeps its face for good, so saved Cards
// never change their look.
export const cardFonts: Readonly<Record<CardFontId, CardFont>> = {
    "card-font-1": { fontFamily: "system-ui, sans-serif" },
    "card-font-2": { fontFamily: "Georgia, serif" },
    "card-font-3": { fontFamily: "ui-monospace, monospace" },
    "card-font-4": { fontFamily: '"Comic Sans MS", "Apple Chancery", cursive' },
};
