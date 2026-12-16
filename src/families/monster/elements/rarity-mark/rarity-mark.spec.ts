import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { rarities, rarityMarkContentSchema } from "./definition";

const isValid = (value: unknown) => v.is(rarityMarkContentSchema, value);

describe("Rarity mark content", () => {
    // Cards store these ids, so renaming or dropping one breaks saved Cards.
    it("has the stable ids of the nine rarities", () => {
        expect(rarities).toEqual([
            "common",
            "uncommon",
            "rare",
            "double-rare",
            "ultra-rare",
            "illustration-rare",
            "special-illustration-rare",
            "hyper-rare",
            "promo",
        ]);
    });

    it.each(rarities)("accepts the %s rarity", (rarity) => {
        expect(isValid({ rarity })).toBe(true);
    });

    it("rejects a rarity that doesn't exist, or none", () => {
        expect(isValid({ rarity: "legendary" })).toBe(false);
        expect(isValid({ rarity: null })).toBe(false);
        expect(isValid({})).toBe(false);
    });
});
