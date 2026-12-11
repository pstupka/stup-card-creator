import type { Stage } from "../elements/stage-strip";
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
    stages: {
        basic: "Basic",
        "stage-1": "Stage 1",
        "stage-2": "Stage 2",
    },
} satisfies { energyTypes: Record<EnergyType, string>; stages: Record<Stage, string> };

// The shape every language's Monster Family messages must match.
export type MonsterMessageSchema = typeof en;

export default en;
