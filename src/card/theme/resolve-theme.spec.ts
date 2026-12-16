import { describe, expect, it } from "vitest";
import { defaultReadyMadeTheme, type ReadyMadeTheme } from "./ready-made-theme";
import { resolveTheme } from "./resolve-theme";
import type { ThemeOverrides } from "./theme";

const sunset: ReadyMadeTheme = {
    id: "sunset-v1",
    values: {
        frame: { type: "solid", color: "#ff7a1a" },
        background: { type: "holographic" },
        font: "card-font-2",
    },
};
const themes = [defaultReadyMadeTheme, sunset];

describe("resolveTheme", () => {
    it("gives the Ready-made Theme's values when nothing is overridden", () => {
        expect(resolveTheme("sunset-v1", {}, themes)).toEqual(sunset.values);
    });

    it.each<ThemeOverrides>([
        { frame: { type: "holographic" } },
        { background: { type: "solid", color: "#ffffff" } },
        { font: "card-font-3" },
    ])("replaces only the overridden value: %j", (overrides) => {
        expect(resolveTheme("sunset-v1", overrides, themes)).toEqual({
            ...sunset.values,
            ...overrides,
        });
    });

    it("treats an undefined override as missing", () => {
        const overrides = { frame: undefined, background: undefined, font: undefined };
        expect(resolveTheme("sunset-v1", overrides, themes)).toEqual(sunset.values);
    });

    // Such as a Card from a newer version of the app (ADR 0007).
    it("falls back to the default Ready-made Theme for an unknown id, keeping the overrides", () => {
        expect(resolveTheme("sunset-v2", { font: "card-font-3" }, themes)).toEqual({
            ...defaultReadyMadeTheme.values,
            font: "card-font-3",
        });
    });
});
