import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";

// A decorative border drawn along the edges of the Element's box, inside the Card's own frame.
// It has no content of its own: its colour comes from the Theme (ADR 0007).
export const innerFrameContentSchema = v.object({});

export type InnerFrameContent = v.InferOutput<typeof innerFrameContentSchema>;

export const innerFrameElement = {
    kind: "inner-frame",
    families: "all",
    contentSchema: innerFrameContentSchema,
    defaultLayer: "decorations",
    // Nearly the whole card face, inset by about the same distance on every side.
    defaultSize: { width: 90, height: 93 },
} as const satisfies ElementDefinition;
