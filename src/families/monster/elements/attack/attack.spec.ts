import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { attackContentSchema } from "./definition";

const isValid = (value: unknown) => v.is(attackContentSchema, value);

const sunbeamNap = { name: "Sunbeam Nap", energyCost: ["fire"], damage: "20", text: "" };

describe("Attack content", () => {
    it("accepts a named Attack with an Energy Cost and damage", () => {
        expect(isValid(sunbeamNap)).toBe(true);
    });

    it("accepts an Attack with no Energy Cost, no damage and no text", () => {
        expect(isValid({ ...sunbeamNap, energyCost: [], damage: "" })).toBe(true);
    });

    it("accepts damage written as printed, such as 20+", () => {
        expect(isValid({ ...sunbeamNap, damage: "20+" })).toBe(true);
    });

    // One type repeated 0 to 5 times is the Editor's rule, not the stored schema's (ADR 0011),
    // so mixed and longer costs can come later without a migration.
    it("accepts a mixed or longer Energy Cost than the Editor offers", () => {
        expect(isValid({ ...sunbeamNap, energyCost: ["fire", "colorless"] })).toBe(true);
        expect(isValid({ ...sunbeamNap, energyCost: Array(6).fill("water") })).toBe(true);
    });

    it("rejects an Energy Cost with an Energy Type that doesn't exist", () => {
        expect(isValid({ ...sunbeamNap, energyCost: ["fire", "plasma"] })).toBe(false);
    });

    it("rejects an Energy Cost that isn't a list", () => {
        expect(isValid({ ...sunbeamNap, energyCost: "fire" })).toBe(false);
    });

    it("rejects damage stored as a number", () => {
        expect(isValid({ ...sunbeamNap, damage: 20 })).toBe(false);
    });

    it.each(["name", "energyCost", "damage", "text"])("rejects content with no %s", (field) => {
        const content: Record<string, unknown> = { ...sunbeamNap };
        delete content[field];
        expect(isValid(content)).toBe(false);
    });
});
