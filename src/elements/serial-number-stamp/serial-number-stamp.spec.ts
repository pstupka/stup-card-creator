import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { serialNumberStampContentSchema } from "./definition";

const isValid = (value: unknown) => v.is(serialNumberStampContentSchema, value);

describe("Serial number stamp content", () => {
    it("accepts a serial number as printed, or any other text, including none", () => {
        expect(isValid({ text: "07/99" })).toBe(true);
        expect(isValid({ text: "1/∞" })).toBe(true);
        expect(isValid({ text: "" })).toBe(true);
    });

    it("rejects a serial number stored as a number, or no text", () => {
        expect(isValid({ text: 7 })).toBe(false);
        expect(isValid({})).toBe(false);
    });
});
