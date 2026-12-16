import * as v from "valibot";
import type { ElementDefinition } from "@/card/element-definition";
import { monsterFamilyId } from "../../id";

// A date or year stamped on the Card. Stored as the user writes it, not as a calendar date, so
// "2026", "12.12.2026" and "Summer 2026" all work and print the same in either Card language.
export const dateStampContentSchema = v.object({ text: v.string() });

export type DateStampContent = v.InferOutput<typeof dateStampContentSchema>;

export const dateStampElement = {
    kind: "date-stamp",
    families: [monsterFamilyId],
    contentSchema: dateStampContentSchema,
    defaultLayer: "decorations",
    defaultSize: { width: 22, height: 5 },
} as const satisfies ElementDefinition;
