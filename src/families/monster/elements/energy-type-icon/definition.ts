import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";
import { energyTypeSchema } from "../../energy-types";
import { monsterFamilyId } from "../../id";

// One Energy Type's icon, such as the large icon of a Basic Energy. It stores its own Energy
// Type rather than following the Card's: the icon is one of the Energy Type defaults, which
// the user can change.
export const energyTypeIconContentSchema = v.object({ energyType: energyTypeSchema });

export type EnergyTypeIconContent = v.InferOutput<typeof energyTypeIconContentSchema>;

export const energyTypeIconElement = {
    kind: "energy-type-icon",
    families: [monsterFamilyId],
    contentSchema: energyTypeIconContentSchema,
    defaultLayer: "text",
    // Square on the 63×88 card face.
    defaultSize: { width: 14, height: 10 },
} as const satisfies ElementDefinition;
