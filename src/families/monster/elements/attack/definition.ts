import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";
import { energyTypeSchema } from "../../energy-types";
import { monsterFamilyId } from "../../id";

// A named move on a Monster Card. A Card may have several.
export const attackContentSchema = v.object({
    name: v.string(),
    // One Energy Type per energy the Attack needs. The Editor keeps it to one type repeated
    // 0 to 5 times; the stored schema takes any list, so mixed costs can come later without a
    // migration (ADR 0011).
    energyCost: v.array(energyTypeSchema),
    // As printed, such as "30" or "20+"; empty when the Attack deals no damage.
    damage: v.string(),
    // The Attack's effect text; empty when it has none.
    text: v.string(),
});

export type AttackContent = v.InferOutput<typeof attackContentSchema>;

export const attackElement = {
    kind: "attack",
    families: [monsterFamilyId],
    contentSchema: attackContentSchema,
    defaultLayer: "text",
    defaultSize: { width: 85, height: 16 },
} as const satisfies ElementDefinition;
