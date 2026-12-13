import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { cornerFlourishesContentSchema } from "./definition";

describe("Corner flourishes content", () => {
    // Corner flourishes has nothing to type, and its colour comes from the Theme.
    it("is empty", () => {
        expect(v.parse(cornerFlourishesContentSchema, {})).toEqual({});
    });

    it("drops any stray fields", () => {
        expect(v.parse(cornerFlourishesContentSchema, { color: "red" })).toEqual({});
    });
});
