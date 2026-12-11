import { describe, expect, it } from "vitest";
import type { Family } from "@/card/family";
import { monsterFamily } from "@/families/monster";

describe("Monster Family", () => {
    // Typed as the core interface, so the test fails to compile if the module stops fitting it.
    const family: Family = monsterFamily;

    it("has the id that Element definitions name in their families field", () => {
        expect(family.id).toBe("monster");
    });

    it("has the Monster, Trainer and Energy Card Kinds, in Kind picker order", () => {
        expect(family.cardKinds).toEqual(["monster", "trainer", "energy"]);
    });

    it("has no duplicate Card Kind ids", () => {
        expect(new Set(family.cardKinds).size).toBe(family.cardKinds.length);
    });
});
