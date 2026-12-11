import { describe, expect, it } from "vitest";
import { energyTypes } from "./energy-types";

describe("Energy Types", () => {
    // Cards store these ids, so renaming or dropping one breaks saved Cards.
    it("are the eleven stable ids, in GLOSSARY.md order", () => {
        expect(energyTypes).toEqual([
            "grass",
            "fire",
            "water",
            "lightning",
            "psychic",
            "fighting",
            "darkness",
            "metal",
            "fairy",
            "dragon",
            "colorless",
        ]);
    });
});
