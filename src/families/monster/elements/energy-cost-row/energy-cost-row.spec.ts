import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { energyCostRowContentSchema } from "./definition";

const isValid = (value: unknown) => v.is(energyCostRowContentSchema, value);

describe("Energy cost row content", () => {
    it("accepts a list of Energy Types, including an empty one", () => {
        expect(isValid({ energyCost: ["fire", "fire"] })).toBe(true);
        expect(isValid({ energyCost: [] })).toBe(true);
    });

    it("accepts mixed Energy Types", () => {
        expect(isValid({ energyCost: ["fire", "colorless"] })).toBe(true);
    });

    it("rejects an Energy Type that doesn't exist", () => {
        expect(isValid({ energyCost: ["fire", "plasma"] })).toBe(false);
    });

    it("rejects an Energy Cost that isn't a list, or none", () => {
        expect(isValid({ energyCost: "fire" })).toBe(false);
        expect(isValid({})).toBe(false);
    });
});
