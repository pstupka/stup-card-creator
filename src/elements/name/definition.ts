import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";

// The Card's name, such as "Sir Snoozles". The Editor keeps it to its content range; the
// stored schema checks only the type (ADR 0011).
export const nameContentSchema = v.object({ text: v.string() });

export type NameContent = v.InferOutput<typeof nameContentSchema>;

export const nameElement = {
    kind: "name",
    families: "all",
    contentSchema: nameContentSchema,
    defaultLayer: "text",
    defaultSize: { width: 60, height: 6 },
} as const satisfies ElementDefinition;
