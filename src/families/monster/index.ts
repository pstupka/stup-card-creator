import type { Family } from "@/card/family";

// The Monster Family, the only Family in v1 (ADR 0008). v1 stores no Family id on a Card:
// the id exists for the catalogue and for Element definitions' `families` field.
export const monsterCardKinds = ["monster", "trainer", "energy"] as const;

export type MonsterCardKind = (typeof monsterCardKinds)[number];

export const monsterFamily = {
    id: "monster",
    cardKinds: monsterCardKinds,
} as const satisfies Family;
