import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { signatureContentSchema } from "./definition";

const isValid = (value: unknown) => v.is(signatureContentSchema, value);

describe("Signature content", () => {
    it("accepts any text, including none", () => {
        expect(isValid({ text: "Grandma ♥" })).toBe(true);
        expect(isValid({ text: "" })).toBe(true);
    });

    it("rejects text that isn't a string, or no text", () => {
        expect(isValid({ text: 7 })).toBe(false);
        expect(isValid({})).toBe(false);
    });
});
