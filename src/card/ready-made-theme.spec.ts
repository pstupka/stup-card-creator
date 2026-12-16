import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { readyMadeThemes } from "./ready-made-theme";
import { fillSchema } from "./theme";

describe("Ready-made Themes", () => {
    // Cards store these ids, so a mistyped one can't be fixed after it ships.
    it.each(readyMadeThemes)("$id is a lowercase name with a whole version", ({ id }) => {
        expect(id).toMatch(/^[a-z]+(-[a-z]+)*-v[1-9]\d*$/);
    });

    // A redesign copied from an old Theme needs the next version in its id (ADR 0007).
    it("have no two with the same id", () => {
        const ids = readyMadeThemes.map((theme) => theme.id);
        expect(new Set(ids).size).toBe(ids.length);
    });

    // The type only says a colour is a string. The colour pickers start from these values.
    it.each(readyMadeThemes)("$id has a readable frame and background", ({ values }) => {
        expect(v.is(fillSchema, values.frame)).toBe(true);
        expect(v.is(fillSchema, values.background)).toBe(true);
    });
});
