import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";

// A label with a row of stars, such as "Naps ★★★★★".
export const starRatingContentSchema = v.object({
    // What is being rated; empty prints the stars alone.
    label: v.string(),
    // How many stars are printed, so never negative. There is no "out of five": a low rating
    // prints fewer stars, not empty ones. Any upper limit is the Editor's rule, not the stored
    // schema's (ADR 0011).
    stars: v.pipe(v.number(), v.integer(), v.minValue(0)),
});

export type StarRatingContent = v.InferOutput<typeof starRatingContentSchema>;

export const starRatingElement = {
    kind: "star-rating",
    families: "all",
    contentSchema: starRatingContentSchema,
    defaultLayer: "text",
    defaultSize: { width: 45, height: 5 },
} as const satisfies ElementDefinition;
