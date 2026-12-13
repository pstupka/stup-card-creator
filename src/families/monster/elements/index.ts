import { abilityElement } from "./ability";
import { attackElement } from "./attack";
import { effectElement } from "./effect";
import { hpElement } from "./hp";
import { stageStripElement } from "./stage-strip";
import { trainerSubtypeLabelElement } from "./trainer-subtype-label";

// The Element kinds only the Monster Family has.
export const monsterElements = [
    hpElement,
    stageStripElement,
    attackElement,
    abilityElement,
    effectElement,
    trainerSubtypeLabelElement,
] as const;
