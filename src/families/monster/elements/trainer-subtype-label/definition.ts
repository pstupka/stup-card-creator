import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";
import { monsterFamilyId } from "../../id";

// Shows the Card's Trainer Subtype ("Item", "Supporter"…). It has no content of its own:
// the Subtype is a Family setting of the Card, so the label always matches it. On a Card with
// no Trainer Subtype it shows nothing.
export const trainerSubtypeLabelContentSchema = v.object({});

export type TrainerSubtypeLabelContent = v.InferOutput<typeof trainerSubtypeLabelContentSchema>;

export const trainerSubtypeLabelElement = {
    kind: "trainer-subtype-label",
    families: [monsterFamilyId],
    contentSchema: trainerSubtypeLabelContentSchema,
    defaultLayer: "text",
    defaultSize: { width: 30, height: 4 },
} as const satisfies ElementDefinition;
