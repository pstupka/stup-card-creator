import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";
import { monsterFamilyId } from "../../id";

// The Stage a Monster Card is at. Stored ids; the words printed on the Card ("Stage 1")
// come from the Monster Family's message files in the Card language.
export const stages = ["basic", "stage-1", "stage-2"] as const;

export type Stage = (typeof stages)[number];

export const stageStripContentSchema = v.object({
    stage: v.picklist(stages),
    // The name of the card it evolves from; empty when there is none.
    evolvesFrom: v.string(),
});

export type StageStripContent = v.InferOutput<typeof stageStripContentSchema>;

export const stageStripElement = {
    kind: "stage-strip",
    families: [monsterFamilyId],
    contentSchema: stageStripContentSchema,
    defaultLayer: "text",
    defaultSize: { width: 40, height: 4 },
} as const satisfies ElementDefinition;
