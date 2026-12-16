import * as v from "valibot";
import { describe, expect, expectTypeOf, it } from "vitest";
import { type Card, createCardSchema } from "./card-schema";
import type { Catalogue } from "./catalogue";
import type { ElementDefinition } from "./element-definition";
import type { Family } from "./family";
import type { Placement } from "./placement";

// A small made-up catalogue, so the core schema is tested without any real Family (ADR 0010).
const petFamily = {
    id: "pets",
    cardKinds: ["cat", "dog"],
    messages: {},
    settingsSchema: v.object({ indoor: v.boolean() }),
    elements: [],
    presets: [],
    samples: [],
} as const satisfies Family;

const nameElement = {
    kind: "name",
    families: "all",
    contentSchema: v.object({ text: v.string() }),
    defaultLayer: "text",
    defaultSize: { width: 60, height: 6 },
} as const satisfies ElementDefinition;

const livesElement = {
    kind: "lives",
    families: ["pets"],
    contentSchema: v.object({ count: v.number() }),
    defaultLayer: "text",
    defaultSize: { width: 20, height: 6 },
} as const satisfies ElementDefinition;

const catalogue = {
    families: [petFamily],
    elements: [nameElement, livesElement],
} satisfies Catalogue<"pets">;

const schema = createCardSchema(catalogue);

const placement: Placement = {
    x: 10,
    y: 5,
    width: 60,
    height: 6,
    rotation: 0,
    layer: "text",
    setAside: false,
};

const card: Card<typeof catalogue> = {
    schemaVersion: 1,
    id: "card-1",
    cardKind: "cat",
    title: null,
    familySettings: { indoor: true },
    language: "pl",
    theme: { readyMadeThemeId: "placeholder-v1", overrides: { font: "card-font-2" } },
    presetId: "cat-classic",
    elements: [
        {
            id: "element-1",
            kind: "name",
            presetSlot: "name",
            content: { text: "Sir Snoozles" },
            placement,
        },
        { id: "element-2", kind: "lives", presetSlot: null, content: { count: 9 }, placement },
    ],
    createdAt: 1_797_379_200_000,
    updatedAt: 1_797_379_260_000,
};

const isValid = (value: unknown) => v.is(schema, value);
const withElement = (element: object) => ({
    ...card,
    elements: [{ id: "element-1", presetSlot: null, placement, ...element }],
});

describe("Card schema", () => {
    it("reads a Card back unchanged, its Elements in the same order", () => {
        expect(v.parse(schema, card)).toEqual(card);
    });

    it("checks an Element's content with the schema of its own kind", () => {
        expect(isValid(withElement({ kind: "lives", content: { count: 9 } }))).toBe(true);
        expect(isValid(withElement({ kind: "lives", content: { text: "Nine" } }))).toBe(false);
    });

    it("rejects an Element kind the catalogue doesn't have", () => {
        expect(isValid(withElement({ kind: "banner", content: { text: "Hi" } }))).toBe(false);
    });

    it("takes the Card Kinds and the Family settings from the catalogue's Family", () => {
        expect(isValid({ ...card, cardKind: "monster" })).toBe(false);
        expect(isValid({ ...card, familySettings: { indoor: "yes" } })).toBe(false);
    });

    // Such a Card falls back to the default Ready-made Theme, so it must load (ADR 0007).
    it("accepts a Ready-made Theme id the app doesn't know", () => {
        const theme = { readyMadeThemeId: "from-the-future-v9", overrides: {} };
        expect(isValid({ ...card, theme })).toBe(true);
    });

    // Such a Card resets to its Card Kind's default Preset, so it must load.
    it("accepts a Preset id the app doesn't know", () => {
        expect(isValid({ ...card, presetId: "dropped-preset" })).toBe(true);
    });

    it("rejects a Card from another schema version", () => {
        expect(isValid({ ...card, schemaVersion: 2 })).toBe(false);
    });

    // Checked by `yarn typecheck`, not when the test runs.
    it("types an Element's content by its kind", () => {
        type Element = Card<typeof catalogue>["elements"][number];
        expectTypeOf<Extract<Element, { kind: "lives" }>["content"]>().toEqualTypeOf<{
            count: number;
        }>();
    });
});
