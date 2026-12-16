import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { cardLanguages } from "@/card/card-language";
import type { ElementDefinition } from "@/card/element-definition";
import { type Placement, placementSchema } from "@/card/placement";
import { type Card, cardSchema, catalogue } from "@/catalogue";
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

        // Kinds that fit every Family belong in `elements/`, not in one Family's list.
        it("lists only Element kinds that name it in their Families", () => {
            const misplaced = family.elements.filter(
                (definition: ElementDefinition) =>
                    definition.families === "all" || !definition.families.includes(family.id),
            );
            expect(misplaced.map((definition) => definition.kind)).toEqual([]);
        });

        it("has a Preset for each of its Card Kinds, and none for any other", () => {
            const presetKinds = new Set(family.presets.map((preset) => preset.cardKind));
            expect(presetKinds).toEqual(new Set(family.cardKinds));
        });

        describe.each(family.presets)("Preset $id", ({ slots }) => {
            // Elements store their slot's id, so two slots can't share one.
            it("has no two slots with the same id", () => {
                expect(new Set(slots.map((slot) => slot.id)).size).toBe(slots.length);
            });

            it.each(slots)("has a $id slot for a fitting Element, on the card face", (slot) => {
                const definition: ElementDefinition | undefined = catalogue.elements.find(
                    ({ kind }) => kind === slot.kind,
                );
                expect(
                    definition?.families === "all" || definition?.families.includes(family.id),
                ).toBe(true);

                const { x, y, width, height, setAside } = slot.placement;
                expect(v.is(placementSchema, slot.placement)).toBe(true);
                expect(setAside).toBe(false);
                expect(Math.min(x, y)).toBeGreaterThanOrEqual(0);
                expect(Math.max(x + width, y + height)).toBeLessThanOrEqual(100);
            });
        });
    });

    describe.each(catalogue.families)("the $id Family's sample Cards", (family) => {
        const samples = family.samples.flatMap((sample) =>
            cardLanguages.map((language) => ({ id: sample[language].id, language, sample })),
        );

        it.each(samples)("$id passes the Card schema in $language", ({ language, sample }) => {
            expect(v.parse(cardSchema, sample[language])).toEqual(sample[language]);
            expect(sample[language].language).toBe(language);
        });

        it.each(family.samples)("$en.id differs between languages only in words", ({ en, pl }) => {
            const withoutWords = (card: (typeof family.samples)[number]["en"]) => ({
                ...card,
                language: null,
                elements: card.elements.map((element) => ({ ...element, content: null })),
            });
            expect(withoutWords(pl)).toEqual(withoutWords(en));
        });

        it("have no two with the same id", () => {
            const ids = family.samples.map((sample) => sample.en.id);
            expect(new Set(ids).size).toBe(ids.length);
        });

        it.each(family.cardKinds)("start with one in the default %s Preset", (cardKind) => {
            const sample = family.samples.find(({ en }) => en.cardKind === cardKind);
            const preset = family.presets.find((candidate) => candidate.cardKind === cardKind);
            expect(sample?.en.presetId).toBe(preset?.id);
        });

        // Reset to Preset brings a deleted Element back with a sample's content, so every slot
        // needs some.
        it.each(family.presets)("have one that fills every slot of $id", ({ id, slots }) => {
            const sample = family.samples.find(({ en }) => en.presetId === id);
            expect(sample?.en.elements.map(({ kind, presetSlot }) => [presetSlot, kind])).toEqual(
                slots.map((slot) => [slot.id, slot.kind]),
            );
        });
    });

    // The v1 catalogue in the Editor brief. Cards store these kinds, so renaming or dropping one
    // breaks saved Cards.
    it("has every Element kind in the Editor brief, with the Families it fits", () => {
        const familiesByKind = Object.fromEntries(
            catalogue.elements.map((definition) => [definition.kind, definition.families]),
        );
        expect(familiesByKind).toEqual({
            // Card parts
            name: "all",
            hp: ["monster"],
            "stage-strip": ["monster"],
            artwork: "all",
            attack: ["monster"],
            ability: ["monster"],
            "weakness-resistance-retreat": ["monster"],
            "energy-type-icon": ["monster"],
            "energy-cost-row": ["monster"],
            "flavor-text": "all",
            effect: ["monster"],
            "trainer-subtype-label": ["monster"],
            // Basics
            "free-text": "all",
            "built-in-icon": "all",
            picture: "all",
            // Badge
            "corner-sash": "all",
            // Decorations
            banner: "all",
            "speech-bubble": "all",
            "thought-bubble": "all",
            divider: "all",
            "corner-flourishes": "all",
            "inner-frame": "all",
            "scatter-pack": "all",
            // Marks
            "rarity-mark": ["monster"],
            signature: "all",
            "date-stamp": ["monster"],
            "serial-number-stamp": "all",
            // Fun extras
            "star-rating": "all",
            "dex-style-line": ["monster"],
        });
    });

    // Cards store their Preset's id, so two Presets can't share one.
    it("has no two Presets with the same id", () => {
        const ids = catalogue.families.flatMap(({ presets }) => presets.map(({ id }) => id));
        expect(new Set(ids).size).toBe(ids.length);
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

    it("builds a schema that reads a Monster Card with a shared and a Monster-only Element", () => {
        const placement: Placement = {
            x: 10,
            y: 5,
            width: 40,
            height: 4,
            rotation: 0,
            layer: "text",
            setAside: false,
        };
        const card: Card = {
            schemaVersion: 1,
            id: "card-1",
            cardKind: "monster",
            title: null,
            familySettings: { trainerSubtype: null, energySubtype: null, energyType: "fire" },
            language: "en",
            theme: { readyMadeThemeId: "placeholder-v1", overrides: {} },
            presetId: "monster-classic",
            elements: [
                {
                    id: "element-1",
                    kind: "name",
                    presetSlot: "name",
                    content: { text: "Sir Snoozles" },
                    placement,
                },
                {
                    id: "element-2",
                    kind: "stage-strip",
                    presetSlot: "stage",
                    content: { stage: "basic", evolvesFrom: "" },
                    placement,
                },
            ],
            createdAt: 1_797_379_200_000,
            updatedAt: 1_797_379_200_000,
        };
        expect(v.parse(cardSchema, card)).toEqual(card);
    });
});
