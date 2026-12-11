import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { trainerSubtypeLabelContentSchema } from "./definition";

describe("Trainer Subtype label content", () => {
    // The label shows the Card's Trainer Subtype setting, so it stores nothing of its own.
    it("is empty", () => {
        expect(v.parse(trainerSubtypeLabelContentSchema, {})).toEqual({});
    });

    it("drops any stray fields", () => {
        expect(v.parse(trainerSubtypeLabelContentSchema, { text: "Item" })).toEqual({});
    });
});
