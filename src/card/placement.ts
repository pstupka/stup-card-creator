import * as v from "valibot";
import { layers } from "./layer";

// Card-relative units (ADR 0002): x and width are percentages of the card face's width,
// y and height of its height. Values outside 0–100 are allowed: an Element may hang off the
// edge of the Card (ADR 0003).
const cardRelative = v.pipe(v.number(), v.finite());
const cardRelativeSize = v.pipe(cardRelative, v.gtValue(0));

// Where an Element sits on the card face. A Set-aside Element keeps its Placement, so putting
// it back returns it to the same spot and Layer. Unknown keys are dropped: a Backup from a
// newer schema version is refused before it gets here (ADR 0010).
export const placementSchema = v.object({
    // Top-left corner of the Element before rotation.
    x: cardRelative,
    y: cardRelative,
    width: cardRelativeSize,
    height: cardRelativeSize,
    // Degrees clockwise around the Element's centre; negative tilts left.
    rotation: v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
    layer: v.picklist(layers),
    // True while the Element waits in the Set-aside tray.
    setAside: v.boolean(),
});

export type Placement = v.InferOutput<typeof placementSchema>;
