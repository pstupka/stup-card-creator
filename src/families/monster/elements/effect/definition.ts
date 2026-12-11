import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";
import { monsterFamilyId } from "../../id";

// The rules text of a Trainer Card or a Special Energy.
export const effectContentSchema = v.object({ text: v.string() });

export type EffectContent = v.InferOutput<typeof effectContentSchema>;

export const effectElement = {
    kind: "effect",
    families: [monsterFamilyId],
    contentSchema: effectContentSchema,
    defaultLayer: "text",
    defaultSize: { width: 85, height: 25 },
} as const satisfies ElementDefinition;
