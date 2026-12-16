import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { dateStampContentSchema } from "./definition";

const isValid = (value: unknown) => v.is(dateStampContentSchema, value);

describe("Date stamp content", () => {
    it("accepts a year, a full date or any other wording, including none", () => {
        expect(isValid({ text: "2026" })).toBe(true);
        expect(isValid({ text: "12.12.2026" })).toBe(true);
        expect(isValid({ text: "Summer 2026" })).toBe(true);
        expect(isValid({ text: "" })).toBe(true);
    });

    it("rejects a year stored as a number, or no text", () => {
        expect(isValid({ text: 2026 })).toBe(false);
        expect(isValid({})).toBe(false);
    });
});
