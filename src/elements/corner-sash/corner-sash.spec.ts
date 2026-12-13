import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { cornerSashContentSchema, sashCorners } from "./definition";

const isValid = (value: unknown) => v.is(cornerSashContentSchema, value);

describe("Corner sash content", () => {
    // Cards store these ids, so renaming or dropping one breaks saved Cards.
    it("has the stable ids of the four corners", () => {
        expect(sashCorners).toEqual(["top-left", "top-right", "bottom-left", "bottom-right"]);
    });

    it.each(sashCorners)("accepts a sash across the %s corner", (corner) => {
        expect(isValid({ text: "LIMITED", corner })).toBe(true);
    });

    it("accepts any text, including none", () => {
        expect(isValid({ text: "Promo ×2", corner: "top-right" })).toBe(true);
        expect(isValid({ text: "", corner: "top-right" })).toBe(true);
    });

    it("rejects text that isn't a string, or no text", () => {
        expect(isValid({ text: 7, corner: "top-right" })).toBe(false);
        expect(isValid({ corner: "top-right" })).toBe(false);
    });

    it("rejects a corner that doesn't exist, or none", () => {
        expect(isValid({ text: "PROMO", corner: "middle" })).toBe(false);
        expect(isValid({ text: "PROMO", corner: null })).toBe(false);
        expect(isValid({ text: "PROMO" })).toBe(false);
    });
});
