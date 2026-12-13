import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";
import { energyTypeSchema } from "../../energy-types";
import { monsterFamilyId } from "../../id";

// One Energy Type with its damage change as printed, such as "×2" or "−30"; empty prints
// the Energy Type alone.
const damageModifierSchema = v.object({
    energyType: energyTypeSchema,
    modifier: v.string(),
});

// The row of a Monster Card's Weakness, Resistance and Retreat Cost. The words printed on
// the Card ("Weakness", "Retreat") come from the Monster Family's message files in the Card
// language.
export const weaknessResistanceRetreatContentSchema = v.object({
    // null when the Monster Card has no Weakness.
    weakness: v.nullable(damageModifierSchema),
    // null when the Monster Card has no Resistance.
    resistance: v.nullable(damageModifierSchema),
    // The number of energy to discard, so never negative. Any upper limit is the Editor's
    // rule, not the stored schema's (ADR 0011).
    retreatCost: v.pipe(v.number(), v.integer(), v.minValue(0)),
});

export type WeaknessResistanceRetreatContent = v.InferOutput<
    typeof weaknessResistanceRetreatContentSchema
>;

export const weaknessResistanceRetreatElement = {
    kind: "weakness-resistance-retreat",
    families: [monsterFamilyId],
    contentSchema: weaknessResistanceRetreatContentSchema,
    defaultLayer: "text",
    defaultSize: { width: 85, height: 6 },
} as const satisfies ElementDefinition;
