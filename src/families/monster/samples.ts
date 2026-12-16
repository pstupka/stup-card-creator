import type * as v from "valibot";
import type { CardLanguage } from "@/card/card-language";
import { type Card, type CardElement, cardSchemaVersion } from "@/card/card-schema";
import type { ElementDefinition } from "@/card/element-definition";
import type { SampleCard } from "@/card/sample-card";
import { defaultReadyMadeTheme } from "@/card/theme/ready-made-theme";
import { artworkElement, defaultArtworkFraming } from "@/elements/artwork";
import { flavorTextElement } from "@/elements/flavor-text";
import { nameElement } from "@/elements/name";
import { abilityElement } from "./elements/ability";
import { attackElement } from "./elements/attack";
import { effectElement } from "./elements/effect";
import { energyTypeIconElement } from "./elements/energy-type-icon";
import { hpElement } from "./elements/hp";
import { rarityMarkElement } from "./elements/rarity-mark";
import { stageStripElement } from "./elements/stage-strip";
import { trainerSubtypeLabelElement } from "./elements/trainer-subtype-label";
import { weaknessResistanceRetreatElement } from "./elements/weakness-resistance-retreat";
import { monsterPresets } from "./presets";
import type { MonsterSettings } from "./settings";

// An Element that fills a slot of the sample's Preset, at the slot's Placement.
type InSlot = <Definition extends ElementDefinition>(
    slotId: string,
    definition: Definition,
    content: v.InferOutput<Definition["contentSchema"]>,
) => CardElement;

interface SampleSource {
    id: string;
    cardKind: string;
    presetId: string;
    settings: Partial<MonsterSettings>;
    elements: (language: CardLanguage, inSlot: InSlot) => CardElement[];
}

function sampleCard({ id, cardKind, presetId, settings, elements }: SampleSource): SampleCard {
    const slots = monsterPresets.find((preset) => preset.id === presetId)?.slots;
    const inSlot: InSlot = (slotId, { kind }, content) => {
        const slot = slots?.find((candidate) => candidate.id === slotId);
        if (slot?.kind !== kind) throw new Error(`No ${kind} slot ${slotId} in Preset ${presetId}`);
        return {
            id: slotId,
            kind,
            presetSlot: slotId,
            content,
            placement: { ...slot.placement },
        };
    };
    const inLanguage = (language: CardLanguage): Card => ({
        schemaVersion: cardSchemaVersion,
        id,
        cardKind,
        title: null,
        familySettings: {
            trainerSubtype: null,
            energySubtype: null,
            energyType: null,
            ...settings,
        } satisfies MonsterSettings,
        language,
        theme: { readyMadeThemeId: defaultReadyMadeTheme.id, overrides: {} },
        presetId,
        elements: elements(language, inSlot),
        createdAt: 0,
        updatedAt: 0,
    });
    return { en: inLanguage("en"), pl: inLanguage("pl") };
}

// The sample's bundled Artwork, drawn in build plan 4.8. Until then the id has no image.
const artwork = (id: string) => ({
    imageId: `sample-${id}`,
    framing: { ...defaultArtworkFraming },
});

const sirSnoozles = sampleCard({
    id: "sir-snoozles",
    cardKind: "monster",
    presetId: "monster-classic",
    settings: { energyType: "fire" },
    elements: (language, inSlot) => {
        const words = {
            en: {
                name: "Sir Snoozles",
                attack1: "Sunbeam Nap",
                attack2: "Midnight Zoomies",
                flavor: "Sleeps 18 hours a day and is somehow still tired.",
            },
            pl: {
                name: "Sir Drzemek",
                attack1: "Leżing w słońcu",
                attack2: "Galop o trzeciej w nocy",
                flavor: "Śpi 18 godzin na dobę i wciąż jest niewyspany.",
            },
        }[language];
        return [
            inSlot("stage", stageStripElement, { stage: "basic", evolvesFrom: "" }),
            inSlot("name", nameElement, { text: words.name }),
            inSlot("hp", hpElement, { value: 60 }),
            inSlot("energy-type", energyTypeIconElement, { energyType: "fire" }),
            inSlot("artwork", artworkElement, artwork("sir-snoozles")),
            inSlot("attack-1", attackElement, {
                name: words.attack1,
                energyCost: ["fire"],
                damage: "20",
                text: "",
            }),
            inSlot("attack-2", attackElement, {
                name: words.attack2,
                energyCost: ["fire", "fire"],
                damage: "50",
                text: "",
            }),
            inSlot("weakness-resistance-retreat", weaknessResistanceRetreatElement, {
                weakness: { energyType: "water", modifier: "×2" },
                resistance: null,
                retreatCost: 2,
            }),
            inSlot("flavor-text", flavorTextElement, { text: words.flavor }),
            inSlot("rarity-mark", rarityMarkElement, { rarity: "common" }),
        ];
    },
});

const grandmasLeftovers = sampleCard({
    id: "grandmas-leftovers",
    cardKind: "trainer",
    presetId: "trainer-classic",
    settings: { trainerSubtype: "supporter" },
    elements: (language, inSlot) => {
        const words = {
            en: {
                name: "Grandma's Leftovers",
                effect: "Heal 30 damage from each of your Monsters. You cannot refuse seconds.",
            },
            pl: {
                name: "Wałówka od babci",
                effect: "Ulecz po 30 obrażeń każdemu ze swoich Potworów. Babci się nie odmawia.",
            },
        }[language];
        return [
            inSlot("trainer-subtype", trainerSubtypeLabelElement, {}),
            inSlot("name", nameElement, { text: words.name }),
            inSlot("artwork", artworkElement, artwork("grandmas-leftovers")),
            inSlot("effect", effectElement, { text: words.effect }),
            inSlot("rarity-mark", rarityMarkElement, { rarity: "uncommon" }),
        ];
    },
});

const espressoEnergy = sampleCard({
    id: "espresso-energy",
    cardKind: "energy",
    presetId: "energy-classic",
    settings: { energySubtype: "special" },
    elements: (language, inSlot) => {
        const words = {
            en: {
                name: "Espresso Energy",
                effect: "Provides 2 energy of any Type. The Monster it's attached to can't Retreat. It's too jittery to sit still.",
            },
            pl: {
                name: "Energia Espresso",
                effect: "Daje 2 energie dowolnego Typu. Potwór, do którego jest dołączona, nie może się Wycofać. Tak go nosi, że nie usiedzi w miejscu.",
            },
        }[language];
        return [
            inSlot("name", nameElement, { text: words.name }),
            inSlot("artwork", artworkElement, artwork("espresso-energy")),
            inSlot("effect", effectElement, { text: words.effect }),
            inSlot("rarity-mark", rarityMarkElement, { rarity: "uncommon" }),
        ];
    },
});

const captainPuddle = sampleCard({
    id: "captain-puddle",
    cardKind: "monster",
    presetId: "monster-classic",
    settings: { energyType: "water" },
    elements: (language, inSlot) => {
        const words = {
            en: {
                name: "Captain Puddle",
                attack1: "Shake Off",
                attack1Text:
                    "Your opponent's Active Monster is now soaked. It doesn't care, but you feel better.",
                attack2: "Cannonball",
                flavor: "Has never once walked around a puddle.",
            },
            pl: {
                name: "Kapitan Kałuża",
                attack1: "Wielkie otrzepywanie",
                attack1Text:
                    "Aktywny Potwór przeciwnika jest teraz przemoczony. Jemu to nie przeszkadza, ale tobie od razu lepiej.",
                attack2: "Skok na bombę",
                flavor: "Nigdy w życiu nie ominął żadnej kałuży.",
            },
        }[language];
        return [
            inSlot("stage", stageStripElement, { stage: "basic", evolvesFrom: "" }),
            inSlot("name", nameElement, { text: words.name }),
            inSlot("hp", hpElement, { value: 70 }),
            inSlot("energy-type", energyTypeIconElement, { energyType: "water" }),
            inSlot("artwork", artworkElement, artwork("captain-puddle")),
            inSlot("attack-1", attackElement, {
                name: words.attack1,
                energyCost: ["water"],
                damage: "10",
                text: words.attack1Text,
            }),
            inSlot("attack-2", attackElement, {
                name: words.attack2,
                energyCost: ["water", "water"],
                damage: "40",
                text: "",
            }),
            inSlot("weakness-resistance-retreat", weaknessResistanceRetreatElement, {
                weakness: { energyType: "lightning", modifier: "×2" },
                resistance: null,
                retreatCost: 1,
            }),
            inSlot("flavor-text", flavorTextElement, { text: words.flavor }),
            inSlot("rarity-mark", rarityMarkElement, { rarity: "common" }),
        ];
    },
});

const fernando = sampleCard({
    id: "fernando",
    cardKind: "monster",
    presetId: "monster-ability",
    settings: { energyType: "grass" },
    elements: (language, inSlot) => {
        const words = {
            en: {
                name: "Fernando",
                evolvesFrom: "Sproutling",
                ability: "Leaf Me Alone",
                abilityText: "Fernando takes 20 less damage if nobody has watered it this turn.",
                attack: "Overwater",
                flavor: "Thrives on neglect. Wilts the moment you care.",
            },
            pl: {
                name: "Paprocjusz",
                evolvesFrom: "Kiełek",
                ability: "Odlistuj się",
                abilityText:
                    "Paprocjusz otrzymuje 20 obrażeń mniej, jeśli nikt go nie podlał w tej turze.",
                attack: "Przelanie",
                flavor: "Rośnie jak szalony, gdy się o nim zapomni. Więdnie, gdy tylko okażesz troskę.",
            },
        }[language];
        return [
            inSlot("stage", stageStripElement, {
                stage: "stage-1",
                evolvesFrom: words.evolvesFrom,
            }),
            inSlot("name", nameElement, { text: words.name }),
            inSlot("hp", hpElement, { value: 90 }),
            inSlot("energy-type", energyTypeIconElement, { energyType: "grass" }),
            inSlot("artwork", artworkElement, artwork("fernando")),
            inSlot("ability", abilityElement, { name: words.ability, text: words.abilityText }),
            inSlot("attack-1", attackElement, {
                name: words.attack,
                energyCost: ["grass", "grass"],
                damage: "30",
                text: "",
            }),
            inSlot("weakness-resistance-retreat", weaknessResistanceRetreatElement, {
                weakness: { energyType: "fire", modifier: "×2" },
                resistance: { energyType: "water", modifier: "−30" },
                retreatCost: 2,
            }),
            inSlot("flavor-text", flavorTextElement, { text: words.flavor }),
            inSlot("rarity-mark", rarityMarkElement, { rarity: "uncommon" }),
        ];
    },
});

// In the Editor brief's order. The first of each Card Kind is the one the Kind picker shows and a
// new Card starts from; the Landing page shows all five.
export const monsterSamples: readonly SampleCard[] = [
    sirSnoozles,
    grandmasLeftovers,
    espressoEnergy,
    captainPuddle,
    fernando,
];
