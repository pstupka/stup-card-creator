import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { starRatingContentSchema } from "./definition";

const isValid = (value: unknown) => v.is(starRatingContentSchema, value);

describe("Star rating content", () => {
    it("accepts a label with a number of stars", () => {
        expect(isValid({ label: "Naps", stars: 5 })).toBe(true);
    });

    it("accepts no stars, and stars with an empty label", () => {
        expect(isValid({ label: "Manners", stars: 0 })).toBe(true);
        expect(isValid({ label: "", stars: 3 })).toBe(true);
    });

    // Any upper limit is the Editor's, not the stored schema's (ADR 0011).
    it("accepts more stars than the usual five", () => {
        expect(isValid({ label: "Naps", stars: 11 })).toBe(true);
    });

    it("rejects stars that are negative, a fraction or a string", () => {
        expect(isValid({ label: "Naps", stars: -1 })).toBe(false);
        expect(isValid({ label: "Naps", stars: 4.5 })).toBe(false);
        expect(isValid({ label: "Naps", stars: "★★★★★" })).toBe(false);
    });

    it("rejects content with no label or no stars", () => {
        expect(isValid({ stars: 5 })).toBe(false);
        expect(isValid({ label: "Naps" })).toBe(false);
    });
});
