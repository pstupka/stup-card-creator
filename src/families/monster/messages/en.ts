import type { EnergyType } from "../energy-types";

const en = {
    energyTypes: {
        grass: "Grass",
        fire: "Fire",
        water: "Water",
        lightning: "Lightning",
        psychic: "Psychic",
        fighting: "Fighting",
        darkness: "Darkness",
        metal: "Metal",
        fairy: "Fairy",
        dragon: "Dragon",
        colorless: "Colorless",
    },
} satisfies { energyTypes: Record<EnergyType, string> };

// The shape every language's Monster Family messages must match.
export type MonsterMessageSchema = typeof en;

export default en;
