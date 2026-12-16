import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { energySubtypes, monsterSettingsSchema, trainerSubtypes } from "./settings";

const isValid = (value: unknown) => v.is(monsterSettingsSchema, value);
const none = { trainerSubtype: null, energySubtype: null, energyType: null };

describe("Monster Family settings", () => {
    // Cards store these ids, so renaming or dropping one breaks saved Cards.
    it("have stable Trainer Subtype and Energy Subtype ids", () => {
        expect(trainerSubtypes).toEqual(["item", "supporter", "stadium", "tool"]);
        expect(energySubtypes).toEqual(["basic", "special"]);
    });

    it("need all three keys, each null when it doesn't apply", () => {
        expect(isValid(none)).toBe(true);
        expect(isValid({ ...none, trainerSubtype: "tool" })).toBe(true);
        expect(isValid({ ...none, energySubtype: "basic", energyType: "fire" })).toBe(true);
        expect(isValid({ trainerSubtype: "tool" })).toBe(false);
    });
});
