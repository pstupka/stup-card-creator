import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { energyTypeIconContentSchema } from "./definition";

const isValid = (value: unknown) => v.is(energyTypeIconContentSchema, value);

describe("Energy Type icon content", () => {
    it("accepts any Energy Type, including Colorless", () => {
        expect(isValid({ energyType: "fire" })).toBe(true);
        expect(isValid({ energyType: "colorless" })).toBe(true);
    });

    it("rejects an Energy Type that doesn't exist, or none", () => {
        expect(isValid({ energyType: "plasma" })).toBe(false);
        expect(isValid({ energyType: null })).toBe(false);
        expect(isValid({})).toBe(false);
    });
});
