import * as v from "valibot";
import { cardFontIds } from "./card-font";

// A colour as lowercase "#rrggbb", the form a browser's colour picker gives. One form only, so
// equal colours are equal strings.
export const themeColorSchema = v.pipe(v.string(), v.regex(/^#[0-9a-f]{6}$/));

// What a Card's frame or background is painted with: one plain colour, or a holographic foil whose
// look is up to the Card view. A new type needs a new schema version, because an older app can't
// read it. Read-only, because a Card shares the fills of its Ready-made Theme, which never changes
// (ADR 0007): replace a fill, don't edit it.
export const fillSchema = v.pipe(
    v.variant("type", [
        v.object({ type: v.literal("solid"), color: themeColorSchema }),
        v.object({ type: v.literal("holographic") }),
    ]),
    v.readonly(),
);

export type Fill = v.InferOutput<typeof fillSchema>;

// Everything a Theme decides about a Card's look (GLOSSARY.md).
const themeValuesSchema = v.object({
    frame: fillSchema,
    // The card face behind every Element.
    background: fillSchema,
    font: v.picklist(cardFontIds),
});

export type ThemeValues = v.InferOutput<typeof themeValuesSchema>;

// The Theme values the user changed on one Card. A missing value comes from the Card's
// Ready-made Theme, so the Card stores no copy of it (ADR 0007).
export const themeOverridesSchema = v.partial(themeValuesSchema);

export type ThemeOverrides = v.InferOutput<typeof themeOverridesSchema>;
