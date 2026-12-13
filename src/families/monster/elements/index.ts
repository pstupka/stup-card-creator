import { effectElement } from "./effect";
import { hpElement } from "./hp";
import { stageStripElement } from "./stage-strip";
import { trainerSubtypeLabelElement } from "./trainer-subtype-label";

// The Element kinds only the Monster Family has.
export const monsterElements = [
    hpElement,
    stageStripElement,
    effectElement,
    trainerSubtypeLabelElement,
] as const;
