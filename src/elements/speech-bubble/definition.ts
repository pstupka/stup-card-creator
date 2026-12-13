import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";

// A comic-style speech bubble holding the words the user types.
export const speechBubbleContentSchema = v.object({ text: v.string() });

export type SpeechBubbleContent = v.InferOutput<typeof speechBubbleContentSchema>;

export const speechBubbleElement = {
    kind: "speech-bubble",
    families: "all",
    contentSchema: speechBubbleContentSchema,
    defaultLayer: "decorations",
    defaultSize: { width: 40, height: 20 },
} as const satisfies ElementDefinition;
