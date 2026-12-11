import type { Family } from "@/card/family";
import en from "./messages/en";
import pl from "./messages/pl";

export { energyTypes, type EnergyType } from "./energy-types";

// The Monster Family, the only Family in v1 (ADR 0008). v1 stores no Family id on a Card:
// the id exists for the catalogue and for Element definitions' `families` field.
export const monsterCardKinds = ["monster", "trainer", "energy"] as const;

export type MonsterCardKind = (typeof monsterCardKinds)[number];

export const monsterFamily = {
    id: "monster",
    cardKinds: monsterCardKinds,
    messages: { en, pl },
    // Monster-only Element definitions join from build plan 1.7 on.
    elements: [],
} as const satisfies Family;
