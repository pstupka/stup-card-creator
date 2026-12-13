import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { dividerContentSchema } from "./definition";

describe("Divider content", () => {
    // A divider has nothing to type, and its colour comes from the Theme.
    it("is empty", () => {
        expect(v.parse(dividerContentSchema, {})).toEqual({});
    });
});
