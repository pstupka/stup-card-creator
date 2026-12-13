import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { weaknessResistanceRetreatContentSchema } from "./definition";

const isValid = (value: unknown) => v.is(weaknessResistanceRetreatContentSchema, value);

// Fernando, from the Editor brief: weak to Fire, resists Water (−30), Retreat 2.
const fernando = {
    weakness: { energyType: "fire", modifier: "×2" },
    resistance: { energyType: "water", modifier: "−30" },
    retreatCost: 2,
};

describe("Weakness/Resistance/Retreat row content", () => {
    it("accepts a Weakness, a Resistance and a Retreat Cost", () => {
        expect(isValid(fernando)).toBe(true);
    });

    it("accepts no Weakness, no Resistance and a Retreat Cost of 0", () => {
        expect(isValid({ weakness: null, resistance: null, retreatCost: 0 })).toBe(true);
    });

    it("accepts a Weakness or Resistance printed with no modifier", () => {
        expect(isValid({ ...fernando, weakness: { energyType: "water", modifier: "" } })).toBe(
            true,
        );
    });

    it("rejects a Weakness or Resistance with an Energy Type that doesn't exist", () => {
        expect(isValid({ ...fernando, weakness: { energyType: "plasma", modifier: "×2" } })).toBe(
            false,
        );
        expect(isValid({ ...fernando, resistance: { energyType: "plasma", modifier: "" } })).toBe(
            false,
        );
    });

    it("rejects a Weakness stored as a bare Energy Type", () => {
        expect(isValid({ ...fernando, weakness: "fire" })).toBe(false);
    });

    // A Monster Card has at most one Weakness and one Resistance.
    it("rejects a list of Weaknesses or Resistances", () => {
        expect(isValid({ ...fernando, weakness: [fernando.weakness] })).toBe(false);
        expect(isValid({ ...fernando, resistance: [fernando.resistance] })).toBe(false);
    });

    it("rejects a modifier stored as a number", () => {
        expect(isValid({ ...fernando, resistance: { energyType: "water", modifier: -30 } })).toBe(
            false,
        );
    });

    // Any Retreat Cost range is the Editor's, not the stored schema's (ADR 0011).
    it("accepts a Retreat Cost above anything the Editor offers", () => {
        expect(isValid({ ...fernando, retreatCost: 99 })).toBe(true);
    });

    it("rejects a Retreat Cost that is negative, a fraction or a string", () => {
        expect(isValid({ ...fernando, retreatCost: -1 })).toBe(false);
        expect(isValid({ ...fernando, retreatCost: 1.5 })).toBe(false);
        expect(isValid({ ...fernando, retreatCost: "2" })).toBe(false);
    });

    it.each(["weakness", "resistance", "retreatCost"])("rejects content with no %s", (field) => {
        const content: Record<string, unknown> = { ...fernando };
        delete content[field];
        expect(isValid(content)).toBe(false);
    });
});
