import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { builtInIconContentSchema, builtInIcons } from "./definition";

const isValid = (value: unknown) => v.is(builtInIconContentSchema, value);

describe("Built-in icon content", () => {
    // Cards store these ids, so renaming or dropping one breaks saved Cards.
    it("has the stable built-in icon ids", () => {
        expect(builtInIcons).toEqual([
            "heart",
            "paw",
            "sparkle",
            "moon",
            "sun",
            "cloud",
            "flower",
            "music-note",
        ]);
    });

    it.each(builtInIcons)("accepts the %s icon", (icon) => {
        expect(isValid({ icon })).toBe(true);
    });

    it("rejects an icon that isn't in the set, or none", () => {
        expect(isValid({ icon: "rocket" })).toBe(false);
        expect(isValid({ icon: "" })).toBe(false);
        expect(isValid({ icon: null })).toBe(false);
        expect(isValid({})).toBe(false);
    });
});
