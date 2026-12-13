import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";

// A short line of story or joke under the Artwork. A Card may have several.
export const flavorTextContentSchema = v.object({ text: v.string() });

export type FlavorTextContent = v.InferOutput<typeof flavorTextContentSchema>;

export const flavorTextElement = {
    kind: "flavor-text",
    families: "all",
    contentSchema: flavorTextContentSchema,
    defaultLayer: "text",
    defaultSize: { width: 85, height: 8 },
} as const satisfies ElementDefinition;
