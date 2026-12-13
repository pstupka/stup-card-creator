import * as v from "valibot";

// The id of an image the Card shows, such as its Artwork or a Picture. Elements store this
// id, not the image: a user's image is stored apart from the Card as a Blob (ADR 0001), and
// the sample Cards' Artwork ships as bundled files. The Card view's image source looks the id
// up (ADR 0010). An empty id points at nothing, so it isn't readable; an id whose image is
// missing still is, and shows as an Element with no image (ADR 0011).
export const imageIdSchema = v.pipe(v.string(), v.minLength(1));

export type ImageId = v.InferOutput<typeof imageIdSchema>;
