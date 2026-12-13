import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { abilityContentSchema } from "./definition";

const isValid = (value: unknown) => v.is(abilityContentSchema, value);

describe("Ability content", () => {
    it("accepts a name and text, including none", () => {
        expect(
            isValid({
                name: "Leaf Me Alone",
                text: "Fernando takes 20 less damage if nobody has watered it this turn.",
            }),
        ).toBe(true);
        expect(isValid({ name: "", text: "" })).toBe(true);
    });

    it("rejects a name or text that isn't a string", () => {
        expect(isValid({ name: 7, text: "" })).toBe(false);
        expect(isValid({ name: "", text: 7 })).toBe(false);
    });

    it("rejects content with no name or no text", () => {
        expect(isValid({ text: "" })).toBe(false);
        expect(isValid({ name: "" })).toBe(false);
    });
});
