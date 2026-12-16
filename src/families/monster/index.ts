import type { Family } from "@/card/family";
import { monsterElements } from "./elements";
import { monsterFamilyId } from "./id";
import en from "./messages/en";
import pl from "./messages/pl";
import { monsterPresets } from "./presets";
import { monsterSamples } from "./samples";
import { monsterSettingsSchema } from "./settings";

export { energyTypes, type EnergyType } from "./energy-types";
export {
    energySubtypes,
    type EnergySubtype,
    type MonsterSettings,
    trainerSubtypes,
    type TrainerSubtype,
} from "./settings";

// The Monster Family, the only Family in v1 (ADR 0008). v1 stores no Family id on a Card:
// the id exists for the catalogue and for Element definitions' `families` field.
export const monsterCardKinds = ["monster", "trainer", "energy"] as const;

export type MonsterCardKind = (typeof monsterCardKinds)[number];

export const monsterFamily = {
    id: monsterFamilyId,
    cardKinds: monsterCardKinds,
    messages: { en, pl },
    settingsSchema: monsterSettingsSchema,
    elements: monsterElements,
    presets: monsterPresets,
    samples: monsterSamples,
} as const satisfies Family;
