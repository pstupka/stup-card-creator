import * as v from "valibot";
import { energyTypeSchema } from "./energy-types";

// Stored ids, so they never change.
export const trainerSubtypes = ["item", "supporter", "stadium", "tool"] as const;

export type TrainerSubtype = (typeof trainerSubtypes)[number];

export const energySubtypes = ["basic", "special"] as const;

export type EnergySubtype = (typeof energySubtypes)[number];

// The Monster Family's Family settings. Every key is always there, null when it doesn't apply to
// the Card. Which ones apply to which Card Kind is the Editor's business, not checked here
// (ADR 0011).
export const monsterSettingsSchema = v.object({
    trainerSubtype: v.nullable(v.picklist(trainerSubtypes)),
    energySubtype: v.nullable(v.picklist(energySubtypes)),
    // Of a Monster Card or a Basic Energy.
    energyType: v.nullable(energyTypeSchema),
});

export type MonsterSettings = v.InferOutput<typeof monsterSettingsSchema>;
