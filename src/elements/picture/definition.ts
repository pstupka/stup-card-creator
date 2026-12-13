import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";
import { imageIdSchema } from "@/card/image-id";

// A user-supplied image placed on the Card as its own Element, separate from its Artwork.
// A Card may have several.
export const pictureContentSchema = v.object({
    // null until the user adds an image.
    imageId: v.nullable(imageIdSchema),
});

export type PictureContent = v.InferOutput<typeof pictureContentSchema>;

export const pictureElement = {
    kind: "picture",
    families: "all",
    contentSchema: pictureContentSchema,
    defaultLayer: "pictures",
    // Square on the 63×88 card face.
    defaultSize: { width: 30, height: 21.5 },
} as const satisfies ElementDefinition;
