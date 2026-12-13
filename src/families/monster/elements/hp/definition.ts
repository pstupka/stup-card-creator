import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";
import { monsterFamilyId } from "../../id";

// A Monster Card's HP. The Editor keeps it to its content range (10 to 340); the stored
// schema checks only that it's a whole number (ADR 0011).
export const hpContentSchema = v.object({ value: v.pipe(v.number(), v.integer()) });

export type HpContent = v.InferOutput<typeof hpContentSchema>;

export const hpElement = {
    kind: "hp",
    families: [monsterFamilyId],
    contentSchema: hpContentSchema,
    defaultLayer: "text",
    defaultSize: { width: 20, height: 6 },
} as const satisfies ElementDefinition;
