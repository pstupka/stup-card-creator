import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { stages, stageStripContentSchema } from "./definition";

const isValid = (value: unknown) => v.is(stageStripContentSchema, value);

describe("Stage strip content", () => {
    // Cards store these ids, so renaming or dropping one breaks saved Cards.
    it("has the stable Stage ids Basic, Stage 1 and Stage 2", () => {
        expect(stages).toEqual(["basic", "stage-1", "stage-2"]);
    });

    it("accepts a Basic with nothing to evolve from", () => {
        expect(isValid({ stage: "basic", evolvesFrom: "" })).toBe(true);
    });

    it("accepts a Stage 1 naming the card it evolves from", () => {
        expect(isValid({ stage: "stage-1", evolvesFrom: "Sir Snoozles" })).toBe(true);
    });

    it("rejects a Stage that doesn't exist", () => {
        expect(isValid({ stage: "stage-3", evolvesFrom: "" })).toBe(false);
    });

    it("rejects content with no evolvesFrom", () => {
        expect(isValid({ stage: "basic" })).toBe(false);
    });
});
