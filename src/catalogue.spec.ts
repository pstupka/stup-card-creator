import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { placementSchema } from "@/card/placement";
import { catalogue } from "@/catalogue";
import { i18n, interfaceLanguages } from "@/i18n";

describe("catalogue", () => {
    describe.each(catalogue.families)("the $id Family", (family) => {
        it.each(interfaceLanguages)(
            "has its %s messages merged into the app's under families.<id>",
            (language) => {
                const appMessages = i18n.global.getLocaleMessage(language);
                expect(appMessages.families[family.id]).toEqual(family.messages[language]);
            },
        );
    });

    // Stored Elements name their definition by kind, so two definitions can't share one.
    it("has no two Element definitions with the same kind", () => {
        const kinds = catalogue.elements.map((definition) => definition.kind);
        expect(new Set(kinds).size).toBe(kinds.length);
    });

    // A new Element lands at its default size, so that size must make a valid Placement.
    it("gives every Element definition a default size that a Placement accepts", () => {
        const invalid = catalogue.elements.filter(
            (definition) =>
                !v.is(placementSchema, {
                    x: 0,
                    y: 0,
                    ...definition.defaultSize,
                    rotation: 0,
                    layer: definition.defaultLayer,
                    setAside: false,
                }),
        );
        expect(invalid.map((definition) => definition.kind)).toEqual([]);
    });
});
