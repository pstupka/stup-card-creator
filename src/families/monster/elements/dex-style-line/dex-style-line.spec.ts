import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { dexStyleLineContentSchema } from "./definition";

const isValid = (value: unknown) => v.is(dexStyleLineContentSchema, value);

describe("Dex-style line content", () => {
    it("accepts any text, including none", () => {
        expect(isValid({ text: "Length 30 cm · Weight 4 kg · Loves: boxes" })).toBe(true);
        expect(isValid({ text: "" })).toBe(true);
    });

    it("rejects a list of facts, or no text", () => {
        expect(isValid({ text: ["Length 30 cm", "Weight 4 kg"] })).toBe(false);
        expect(isValid({})).toBe(false);
    });
});
