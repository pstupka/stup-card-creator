import * as v from "valibot";
import { describe, expect, it } from "vitest";
import type { Catalogue } from "./catalogue";
import type { ElementDefinition } from "./element-definition";
import type { Family } from "./family";

// These checks run at compile time: `yarn typecheck` fails if a @ts-expect-error line
// stops being an error.

const testFamily = {
    id: "test",
    cardKinds: ["only"],
    messages: {},
    settingsSchema: v.object({}),
    elements: [],
    presets: [],
    samples: [],
} as const satisfies Family;

const nameDefinition = {
    kind: "name",
    families: "all",
    contentSchema: v.object({ text: v.string() }),
    defaultLayer: "text",
    defaultSize: { width: 80, height: 8 },
} as const satisfies ElementDefinition;

describe("Element definition", () => {
    it("must declare the Card Families it fits", () => {
        // @ts-expect-error: `families` is required (ADR 0009).
        const definition: ElementDefinition = {
            kind: "name",
            contentSchema: v.object({ text: v.string() }),
            defaultLayer: "text",
            defaultSize: { width: 80, height: 8 },
        };
        expect(definition).not.toHaveProperty("families");
    });

    it("may name only Card Families in its catalogue", () => {
        const catalogue: Catalogue<"test"> = {
            families: [testFamily],
            // @ts-expect-error: "other" is not a Family in this catalogue.
            elements: [{ ...nameDefinition, families: ["other"] }],
        };
        expect(catalogue.elements).toHaveLength(1);
    });
});
