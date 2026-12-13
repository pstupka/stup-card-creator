import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";
import { imageIdSchema } from "@/card/image-id";

// The user-supplied illustration shown on the Card.
export const artworkContentSchema = v.object({
    // null until the user adds an image: the Card then shows an empty drop target.
    imageId: v.nullable(imageIdSchema),
});

export type ArtworkContent = v.InferOutput<typeof artworkContentSchema>;

export const artworkElement = {
    kind: "artwork",
    families: "all",
    contentSchema: artworkContentSchema,
    defaultLayer: "pictures",
    defaultSize: { width: 85, height: 40 },
} as const satisfies ElementDefinition;
