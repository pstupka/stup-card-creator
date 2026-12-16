import { describe, expect, it } from "vitest";
import { cardFontIds } from "./card-font";

describe("Card fonts", () => {
    // Cards store these ids, so renaming or dropping one breaks saved Cards.
    it("have the stable ids of the four fonts", () => {
        expect(cardFontIds).toEqual(["card-font-1", "card-font-2", "card-font-3", "card-font-4"]);
    });
});
