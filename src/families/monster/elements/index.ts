import { abilityElement } from "./ability";
import { attackElement } from "./attack";
import { dateStampElement } from "./date-stamp";
import { dexStyleLineElement } from "./dex-style-line";
import { effectElement } from "./effect";
import { energyCostRowElement } from "./energy-cost-row";
import { energyTypeIconElement } from "./energy-type-icon";
import { hpElement } from "./hp";
import { rarityMarkElement } from "./rarity-mark";
import { stageStripElement } from "./stage-strip";
import { trainerSubtypeLabelElement } from "./trainer-subtype-label";
import { weaknessResistanceRetreatElement } from "./weakness-resistance-retreat";

// The Element kinds only the Monster Family has.
export const monsterElements = [
    hpElement,
    stageStripElement,
    attackElement,
    abilityElement,
    weaknessResistanceRetreatElement,
    energyTypeIconElement,
    energyCostRowElement,
    effectElement,
    trainerSubtypeLabelElement,
    rarityMarkElement,
    dateStampElement,
    dexStyleLineElement,
] as const;
