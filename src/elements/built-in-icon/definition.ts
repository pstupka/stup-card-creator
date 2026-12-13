import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";

// The built-in icon set, drawn as original art (ADR 0004). Cards store these ids. The list is
// provisional, with placeholder icons, until the set is drawn (build plan 4.6). Once Cards are
// saved, ids may be added but never renamed or dropped without a migration that maps them to
// a kept id: an unknown id makes the whole Card unreadable.
export const builtInIcons = [
    "heart",
    "paw",
    "sparkle",
    "moon",
    "sun",
    "cloud",
    "flower",
    "music-note",
] as const;

export type BuiltInIcon = (typeof builtInIcons)[number];

// One icon from the built-in icon set, placed on the Card as its own Element.
export const builtInIconContentSchema = v.object({ icon: v.picklist(builtInIcons) });

export type BuiltInIconContent = v.InferOutput<typeof builtInIconContentSchema>;

export const builtInIconElement = {
    kind: "built-in-icon",
    families: "all",
    contentSchema: builtInIconContentSchema,
    defaultLayer: "decorations",
    // Square on the 63×88 card face.
    defaultSize: { width: 14, height: 10 },
} as const satisfies ElementDefinition;
