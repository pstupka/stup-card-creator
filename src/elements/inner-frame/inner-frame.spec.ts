import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { innerFrameContentSchema } from "./definition";

describe("Inner frame content", () => {
    // An inner frame has nothing to type, and its colour comes from the Theme.
    it("is empty", () => {
        expect(v.parse(innerFrameContentSchema, {})).toEqual({});
    });

    it("drops any stray fields", () => {
        expect(v.parse(innerFrameContentSchema, { color: "red" })).toEqual({});
    });
});
