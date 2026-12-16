import * as v from "valibot";
import { cardLanguages } from "./card-language";
import type { Catalogue } from "./catalogue";
import type { ElementDefinition } from "./element-definition";
import { type Placement, placementSchema } from "./placement";
import { themeOverridesSchema } from "./theme/theme";

// The version every saved Card carries. Once the app is released, a change to the stored shape
// raises it and ships with a migration.
export const cardSchemaVersion = 1;

const idSchema = v.pipe(v.string(), v.minLength(1));

// Epoch milliseconds, as `Date.now()` gives them.
const timestampSchema = v.pipe(v.number(), v.finite());

// One Element on a Card. Given a union of definitions, it is a union too, so checking `kind`
// narrows `content`.
export type CardElement<Definition extends ElementDefinition = ElementDefinition> =
    Definition extends ElementDefinition
        ? {
              id: string;
              kind: Definition["kind"];
              presetSlot: string | null;
              content: v.InferOutput<Definition["contentSchema"]>;
              placement: Placement;
          }
        : never;

function elementSchema(definition: ElementDefinition) {
    return v.object({
        id: idSchema,
        kind: v.literal(definition.kind),
        // The slot of the Card's Preset this Element fills; null when it fills none.
        presetSlot: v.nullable(idSchema),
        content: definition.contentSchema,
        placement: placementSchema,
    });
}

// The schema of a stored Card, built from the catalogue so `card/` names no Family (ADR 0010).
// It rejects only what the app can't read: no product limits, no game rules (ADR 0011).
export function createCardSchema<C extends Catalogue>(catalogue: C) {
    type CatalogueFamily = C["families"][number];

    // The casts give back the exact types that mapping over the catalogue loses.
    const cardKinds = catalogue.families.flatMap(
        (family) => family.cardKinds,
    ) as CatalogueFamily["cardKinds"][number][];
    const settingsSchemas = catalogue.families.map(
        (family) => family.settingsSchema as CatalogueFamily["settingsSchema"],
    );
    // Picks the content schema by `kind`, and rejects a kind the catalogue doesn't have.
    const anyElementSchema: v.GenericSchema = v.variant(
        "kind",
        catalogue.elements.map(elementSchema),
    );

    return v.object({
        schemaVersion: v.literal(cardSchemaVersion),
        id: idSchema,
        cardKind: v.picklist(cardKinds),
        // The Card title the user typed; null follows the first name Element. The Editor stores a
        // cleared title as null, not as an empty string.
        title: v.nullable(v.string()),
        // Enough for v1's one Family. A union takes the first schema that fits, so once Cards store
        // their Family (ADR 0008), pick the schema by it instead.
        familySettings: v.union(settingsSchemas),
        language: v.picklist(cardLanguages),
        theme: v.object({
            // Not checked against the Ready-made Themes: an unknown id falls back to the default
            // one (ADR 0007).
            readyMadeThemeId: idSchema,
            overrides: themeOverridesSchema,
        }),
        // The Preset that Reset to Preset goes back to. Not checked against the catalogue, so a Preset
        // can be dropped without making Cards unreadable: they reset to their Card Kind's default.
        presetId: idSchema,
        // In form panel order, which is also the drawing order within a Layer (ADR 0006).
        elements: v.array(
            anyElementSchema as v.GenericSchema<unknown, CardElement<C["elements"][number]>>,
        ),
        createdAt: timestampSchema,
        updatedAt: timestampSchema,
    });
}

// A Card as stored. Without a catalogue type it is any Card, with `content` unknown.
export type Card<C extends Catalogue = Catalogue> = v.InferOutput<
    ReturnType<typeof createCardSchema<C>>
>;
