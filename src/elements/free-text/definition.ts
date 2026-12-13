import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";

// Text the user places anywhere on the Card, with no set role like the name or flavor text.
// A Card may have several.
export const freeTextContentSchema = v.object({ text: v.string() });

export type FreeTextContent = v.InferOutput<typeof freeTextContentSchema>;

export const freeTextElement = {
    kind: "free-text",
    families: "all",
    contentSchema: freeTextContentSchema,
    defaultLayer: "text",
    defaultSize: { width: 40, height: 8 },
} as const satisfies ElementDefinition;
