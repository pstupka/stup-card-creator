import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";
import { imageIdSchema } from "@/card/image-id";

// Which part of the image shows in the Artwork's box. The image always fills its box, like
// the art window of a real card, and whatever overflows is cropped. x and y are the point of
// the image, as percentages of its width and height, that sits at the centre of the box; zoom
// scales the image beyond just filling the box. The renderer clamps them so the image still
// covers the box, so the schema rejects only values it can't draw at all (ADR 0011).
const framingSchema = v.object({
    x: v.pipe(v.number(), v.finite()),
    y: v.pipe(v.number(), v.finite()),
    zoom: v.pipe(v.number(), v.finite(), v.gtValue(0)),
});

export type ArtworkFraming = v.InferOutput<typeof framingSchema>;

// Centred, just filling the box: what a new Artwork, or one given a new image, starts with.
export const defaultArtworkFraming: ArtworkFraming = { x: 50, y: 50, zoom: 1 };

// The user-supplied illustration shown on the Card.
export const artworkContentSchema = v.object({
    // null until the user adds an image: the Card then shows an empty drop target.
    imageId: v.nullable(imageIdSchema),
    framing: framingSchema,
});

export type ArtworkContent = v.InferOutput<typeof artworkContentSchema>;

export const artworkElement = {
    kind: "artwork",
    families: "all",
    contentSchema: artworkContentSchema,
    defaultLayer: "pictures",
    defaultSize: { width: 85, height: 40 },
} as const satisfies ElementDefinition;
