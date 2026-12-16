import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";

// A print-run number such as "07/99". Stored as printed, so leading zeros are kept and a joke
// such as "1/∞" works.
export const serialNumberStampContentSchema = v.object({ text: v.string() });

export type SerialNumberStampContent = v.InferOutput<typeof serialNumberStampContentSchema>;

export const serialNumberStampElement = {
    kind: "serial-number-stamp",
    families: "all",
    contentSchema: serialNumberStampContentSchema,
    defaultLayer: "decorations",
    defaultSize: { width: 20, height: 5 },
} as const satisfies ElementDefinition;
