import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";
import { monsterFamilyId } from "../../id";

// The rarities, from most to least frequent, with the promo last. Each has its own mark, drawn as
// original art (ADR 0004). Cards store these ids. Once Cards are saved, ids may be added but never
// renamed or dropped without a migration that maps them to a kept id: an unknown id makes the
// whole Card unreadable.
export const rarities = [
    "common", // ● black
    "uncommon", // ◆ black
    "rare", // ★ black
    "double-rare", // ★★ black
    "ultra-rare", // ★★ silver
    "illustration-rare", // ★ gold
    "special-illustration-rare", // ★★ gold
    "hyper-rare", // ★★★ gold
    "promo", // ★ with "PROMO"
] as const;

export type Rarity = (typeof rarities)[number];

// The mark for how rare the Card claims to be. Stores the rarity, not the symbol, because several
// rarities share a symbol and differ only in colour or count. The user picks it; it follows no
// other setting of the Card.
export const rarityMarkContentSchema = v.object({ rarity: v.picklist(rarities) });

export type RarityMarkContent = v.InferOutput<typeof rarityMarkContentSchema>;

export const rarityMarkElement = {
    kind: "rarity-mark",
    families: [monsterFamilyId],
    contentSchema: rarityMarkContentSchema,
    defaultLayer: "decorations",
    // Twice as wide as tall on the 63×88 card face, since a mark has up to three stars in a row.
    defaultSize: { width: 14, height: 5 },
} as const satisfies ElementDefinition;
