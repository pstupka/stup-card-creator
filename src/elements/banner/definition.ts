import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";

// A decorative banner printed with a line of text the user types. Any length is stored;
// fitting the text is the Editor's job, not the schema's (ADR 0011).
export const bannerContentSchema = v.object({ text: v.string() });

export type BannerContent = v.InferOutput<typeof bannerContentSchema>;

export const bannerElement = {
    kind: "banner",
    families: "all",
    contentSchema: bannerContentSchema,
    defaultLayer: "decorations",
    defaultSize: { width: 70, height: 8 },
} as const satisfies ElementDefinition;
