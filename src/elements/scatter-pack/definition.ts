import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";

// The scatter packs, drawn as original art (ADR 0004). Cards store these ids. Once Cards are
// saved, ids may be added but never renamed or dropped without a migration that maps them to
// a kept id: an unknown id makes the whole Card unreadable.
export const scatterPacks = ["sparkles", "hearts", "paw-prints", "confetti"] as const;

export type ScatterPack = (typeof scatterPacks)[number];

// Small motifs, such as sparkles or confetti, strewn across the Element's box. The user
// picks which pack.
export const scatterPackContentSchema = v.object({ pack: v.picklist(scatterPacks) });

export type ScatterPackContent = v.InferOutput<typeof scatterPackContentSchema>;

export const scatterPackElement = {
    kind: "scatter-pack",
    families: "all",
    contentSchema: scatterPackContentSchema,
    defaultLayer: "decorations",
    // Square on the 63×88 card face.
    defaultSize: { width: 60, height: 43 },
} as const satisfies ElementDefinition;
