import type * as v from "valibot";
import type { Layer } from "./layer";
import type { Placement } from "./placement";

// One Element kind, such as an Attack or a banner, as the catalogue describes it.
// FamilyId is filled in by the catalogue, so `card/` never names a Family (ADR 0010).
export interface ElementDefinition<FamilyId extends string = string> {
    // The Element kind's stable id. Stored Elements name it, so it never changes.
    readonly kind: string;
    // The Card Families this Element kind fits (ADR 0009). Required, so a new Element kind
    // can't ship without it.
    readonly families: "all" | readonly [FamilyId, ...FamilyId[]];
    // The shape of one Element's content.
    readonly contentSchema: v.GenericSchema;
    // Where a new Element of this kind starts (ADR 0006); the user can change it.
    readonly defaultLayer: Layer;
    // Its size when the Preset has no spot for it: it lands centred on the Card at this size.
    readonly defaultSize: Pick<Placement, "width" | "height">;
}
