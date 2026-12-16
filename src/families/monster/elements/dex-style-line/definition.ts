import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";
import { monsterFamilyId } from "../../id";

// A line of made-up facts, such as "Length 30 cm · Weight 4 kg · Loves: boxes". The user writes
// the whole line, separators included, so a fact needn't be a label with a value.
export const dexStyleLineContentSchema = v.object({ text: v.string() });

export type DexStyleLineContent = v.InferOutput<typeof dexStyleLineContentSchema>;

export const dexStyleLineElement = {
    kind: "dex-style-line",
    families: [monsterFamilyId],
    contentSchema: dexStyleLineContentSchema,
    defaultLayer: "text",
    defaultSize: { width: 85, height: 4 },
} as const satisfies ElementDefinition;
