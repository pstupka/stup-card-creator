import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";
import { monsterFamilyId } from "../../id";

// A named passive or triggered effect on a Monster Card. Unlike an Attack, it has no Energy
// Cost and no damage.
export const abilityContentSchema = v.object({
    name: v.string(),
    text: v.string(),
});

export type AbilityContent = v.InferOutput<typeof abilityContentSchema>;

export const abilityElement = {
    kind: "ability",
    families: [monsterFamilyId],
    contentSchema: abilityContentSchema,
    defaultLayer: "text",
    defaultSize: { width: 85, height: 12 },
} as const satisfies ElementDefinition;
