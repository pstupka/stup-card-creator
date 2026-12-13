import * as v from "valibot";

// The eleven Energy Types (GLOSSARY.md). Cards will store these ids, so they never change;
// display names live in the Monster Family's message files.
export const energyTypes = [
    "grass",
    "fire",
    "water",
    "lightning",
    "psychic",
    "fighting",
    "darkness",
    "metal",
    "fairy",
    "dragon",
    "colorless",
] as const;

export type EnergyType = (typeof energyTypes)[number];

// One stored Energy Type id, such as each entry of an Attack's Energy Cost.
export const energyTypeSchema = v.picklist(energyTypes);
