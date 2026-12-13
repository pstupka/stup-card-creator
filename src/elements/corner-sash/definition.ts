import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";

// The corner of its box the sash cuts across. Stored ids, so they never change.
export const sashCorners = ["top-left", "top-right", "bottom-left", "bottom-right"] as const;

export type SashCorner = (typeof sashCorners)[number];

// A badge: a diagonal band across one corner, printed with a word such as "LIMITED" or
// "PROMO". The text is whatever the user types; the Editor keeps it short, not the schema
// (ADR 0011).
export const cornerSashContentSchema = v.object({
    text: v.string(),
    corner: v.picklist(sashCorners),
});

export type CornerSashContent = v.InferOutput<typeof cornerSashContentSchema>;

export const cornerSashElement = {
    kind: "corner-sash",
    families: "all",
    contentSchema: cornerSashContentSchema,
    defaultLayer: "decorations",
    // Square on the 63×88 card face.
    defaultSize: { width: 35, height: 25 },
} as const satisfies ElementDefinition;
