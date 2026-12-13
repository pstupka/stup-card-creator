import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { scatterPackContentSchema, scatterPacks } from "./definition";

const isValid = (value: unknown) => v.is(scatterPackContentSchema, value);

describe("Scatter pack content", () => {
    // Cards store these ids, so renaming or dropping one breaks saved Cards.
    it("has the stable scatter pack ids", () => {
        expect(scatterPacks).toEqual(["sparkles", "hearts", "paw-prints", "confetti"]);
    });

    it.each(scatterPacks)("accepts the %s pack", (pack) => {
        expect(isValid({ pack })).toBe(true);
    });

    it("rejects a pack that isn't in the set, or none", () => {
        expect(isValid({ pack: "stars" })).toBe(false);
        expect(isValid({ pack: "" })).toBe(false);
        expect(isValid({ pack: null })).toBe(false);
        expect(isValid({})).toBe(false);
    });
});
