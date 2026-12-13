import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";

// Ornamental curls drawn in all four corners of the Element's box. It has no content of its
// own: its colour comes from the Theme (ADR 0007).
export const cornerFlourishesContentSchema = v.object({});

export type CornerFlourishesContent = v.InferOutput<typeof cornerFlourishesContentSchema>;

export const cornerFlourishesElement = {
    kind: "corner-flourishes",
    families: "all",
    contentSchema: cornerFlourishesContentSchema,
    defaultLayer: "decorations",
    // Nearly the whole card face, inset by about the same distance on every side.
    defaultSize: { width: 90, height: 93 },
} as const satisfies ElementDefinition;
