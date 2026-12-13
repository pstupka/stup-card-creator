import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";

// A comic-style thought bubble, a cloud with a trail of small circles, holding the words the
// user types.
export const thoughtBubbleContentSchema = v.object({ text: v.string() });

export type ThoughtBubbleContent = v.InferOutput<typeof thoughtBubbleContentSchema>;

export const thoughtBubbleElement = {
    kind: "thought-bubble",
    families: "all",
    contentSchema: thoughtBubbleContentSchema,
    defaultLayer: "decorations",
    defaultSize: { width: 40, height: 20 },
} as const satisfies ElementDefinition;
