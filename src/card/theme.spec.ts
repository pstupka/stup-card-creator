import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { fillSchema, themeColorSchema, themeOverridesSchema } from "./theme";

describe("Theme colour", () => {
    it("accepts lowercase #rrggbb", () => {
        expect(v.is(themeColorSchema, "#ff7a1a")).toBe(true);
    });

    it.each(["", "red", "#fff", "#FF7A1A", "#ff7a1a80", "ff7a1a", "#gg7a1a"])(
        "rejects %j",
        (color) => {
            expect(v.is(themeColorSchema, color)).toBe(false);
        },
    );
});

describe("Fill", () => {
    const isValid = (value: unknown) => v.is(fillSchema, value);

    it("accepts a solid colour", () => {
        expect(isValid({ type: "solid", color: "#ff7a1a" })).toBe(true);
    });

    it("accepts holographic, which has no colour", () => {
        expect(isValid({ type: "holographic" })).toBe(true);
    });

    it("rejects a bare colour, an unknown type, or solid with no readable colour", () => {
        expect(isValid("#ff7a1a")).toBe(false);
        expect(isValid({ type: "plaid", color: "#ff7a1a" })).toBe(false);
        expect(isValid({ type: "solid", color: "red" })).toBe(false);
        expect(isValid({ type: "solid" })).toBe(false);
    });
});

describe("Theme overrides", () => {
    const isValid = (value: unknown) => v.is(themeOverridesSchema, value);
    const orange = { type: "solid", color: "#ff7a1a" };

    it("accepts any of the three values, or none", () => {
        expect(isValid({})).toBe(true);
        expect(isValid({ frame: orange })).toBe(true);
        expect(
            isValid({ frame: orange, background: { type: "holographic" }, font: "card-font-2" }),
        ).toBe(true);
    });

    it("rejects a value that is there but can't be read", () => {
        expect(isValid({ frame: "red" })).toBe(false);
        expect(isValid({ background: null })).toBe(false);
        expect(isValid({ font: "Comic Sans" })).toBe(false);
    });
});
