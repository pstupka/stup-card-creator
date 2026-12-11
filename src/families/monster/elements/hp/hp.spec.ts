import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { hpContentSchema } from "./definition";

const isValid = (value: unknown) => v.is(hpContentSchema, value);

describe("HP content", () => {
    it("accepts a whole number", () => {
        expect(isValid({ value: 120 })).toBe(true);
    });

    // The 10 to 340 range is the Editor's, not the stored schema's (ADR 0011).
    it("accepts a value outside the Editor's range", () => {
        expect(isValid({ value: 9999 })).toBe(true);
        expect(isValid({ value: 0 })).toBe(true);
    });

    it("rejects a fraction, a string or a missing value", () => {
        expect(isValid({ value: 12.5 })).toBe(false);
        expect(isValid({ value: "120" })).toBe(false);
        expect(isValid({})).toBe(false);
    });
});
