import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";

// A decorative line that separates parts of the Card. It has no content of its own: its colour
// comes from the Theme (ADR 0007), so its Editor section holds only the controls every
// section has, such as the Layer.
export const dividerContentSchema = v.object({});

export type DividerContent = v.InferOutput<typeof dividerContentSchema>;

export const dividerElement = {
    kind: "divider",
    families: "all",
    contentSchema: dividerContentSchema,
    defaultLayer: "decorations",
    defaultSize: { width: 85, height: 2 },
} as const satisfies ElementDefinition;
