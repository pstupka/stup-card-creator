import type { ElementDefinition } from "@/card/element-definition";
import type { Preset, PresetSlot } from "@/card/preset";
import { artworkElement } from "@/elements/artwork";
import { flavorTextElement } from "@/elements/flavor-text";
import { nameElement } from "@/elements/name";
import { abilityElement } from "./elements/ability";
import { attackElement } from "./elements/attack";
import { effectElement } from "./elements/effect";
import { energyTypeIconElement } from "./elements/energy-type-icon";
import { hpElement } from "./elements/hp";
import { rarityMarkElement } from "./elements/rarity-mark";
import { stageStripElement } from "./elements/stage-strip";
import { trainerSubtypeLabelElement } from "./elements/trainer-subtype-label";
import { weaknessResistanceRetreatElement } from "./elements/weakness-resistance-retreat";

// An upright slot in the Element kind's default Layer.
function slot(
    id: string,
    { kind, defaultLayer }: ElementDefinition,
    [x, y, width, height]: [x: number, y: number, width: number, height: number],
): PresetSlot {
    return {
        id,
        kind,
        placement: { x, y, width, height, rotation: 0, layer: defaultLayer, setAside: false },
    };
}

// The first Preset of a Card Kind is its default. The Layouts are placeholders until the Card
// frame is drawn (build plan 4.1); Monster's comes from the Layout prototype.
export const monsterPresets: readonly Preset[] = [
    {
        id: "monster-classic",
        cardKind: "monster",
        slots: [
            slot("stage", stageStripElement, [5, 2.5, 40, 3.5]),
            slot("name", nameElement, [5, 6, 58, 7]),
            slot("hp", hpElement, [63, 6.5, 21, 6]),
            slot("energy-type", energyTypeIconElement, [86, 6.3, 9, 6.4]),
            slot("artwork", artworkElement, [5, 14, 90, 38]),
            slot("attack-1", attackElement, [5, 54, 90, 9]),
            slot("attack-2", attackElement, [5, 64, 90, 9]),
            slot("weakness-resistance-retreat", weaknessResistanceRetreatElement, [5, 75, 90, 6]),
            slot("flavor-text", flavorTextElement, [5, 83, 75, 10]),
            slot("rarity-mark", rarityMarkElement, [81, 91, 14, 5]),
        ],
    },
    // For a Monster with an Ability and one Attack, such as the sample Fernando.
    {
        id: "monster-ability",
        cardKind: "monster",
        slots: [
            slot("stage", stageStripElement, [5, 2.5, 40, 3.5]),
            slot("name", nameElement, [5, 6, 58, 7]),
            slot("hp", hpElement, [63, 6.5, 21, 6]),
            slot("energy-type", energyTypeIconElement, [86, 6.3, 9, 6.4]),
            slot("artwork", artworkElement, [5, 14, 90, 38]),
            slot("ability", abilityElement, [5, 54, 90, 11]),
            slot("attack-1", attackElement, [5, 66, 90, 8]),
            slot("weakness-resistance-retreat", weaknessResistanceRetreatElement, [5, 75, 90, 6]),
            slot("flavor-text", flavorTextElement, [5, 83, 75, 10]),
            slot("rarity-mark", rarityMarkElement, [81, 91, 14, 5]),
        ],
    },
    {
        id: "trainer-classic",
        cardKind: "trainer",
        slots: [
            slot("trainer-subtype", trainerSubtypeLabelElement, [5, 2.5, 40, 3.5]),
            slot("name", nameElement, [5, 6, 90, 7]),
            slot("artwork", artworkElement, [5, 14, 90, 43]),
            slot("effect", effectElement, [5, 60, 90, 29]),
            slot("rarity-mark", rarityMarkElement, [81, 91, 14, 5]),
        ],
    },
    {
        id: "energy-classic",
        cardKind: "energy",
        slots: [
            slot("name", nameElement, [5, 5, 90, 8]),
            slot("artwork", artworkElement, [5, 14, 90, 52]),
            slot("effect", effectElement, [5, 69, 90, 20]),
            slot("rarity-mark", rarityMarkElement, [81, 91, 14, 5]),
        ],
    },
];
