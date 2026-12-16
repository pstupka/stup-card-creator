import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";

// A name signed across the Card in a handwriting-style font. The user types it; nothing is drawn
// by hand or uploaded.
export const signatureContentSchema = v.object({ text: v.string() });

export type SignatureContent = v.InferOutput<typeof signatureContentSchema>;

export const signatureElement = {
    kind: "signature",
    families: "all",
    contentSchema: signatureContentSchema,
    defaultLayer: "text",
    defaultSize: { width: 35, height: 8 },
} as const satisfies ElementDefinition;
