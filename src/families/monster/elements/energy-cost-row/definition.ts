import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";
import { energyTypeSchema } from "../../energy-types";
import { monsterFamilyId } from "../../id";

// A row of Energy Type icons on its own, outside any Attack.
export const energyCostRowContentSchema = v.object({
    // One Energy Type per icon, stored as a list like an Attack's Energy Cost, so the row
    // takes mixed types without a migration (ADR 0011).
    energyCost: v.array(energyTypeSchema),
});

export type EnergyCostRowContent = v.InferOutput<typeof energyCostRowContentSchema>;

export const energyCostRowElement = {
    kind: "energy-cost-row",
    families: [monsterFamilyId],
    contentSchema: energyCostRowContentSchema,
    defaultLayer: "text",
    defaultSize: { width: 30, height: 5 },
} as const satisfies ElementDefinition;
