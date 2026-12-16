import { layers } from "./layer";
import type { Placement } from "./placement";

// The Elements drawn on the card face, from back to front: by Layer, then by their order in the
// Card's list (ADR 0006). Elements in the Set-aside tray aren't on the face, so they're left out.
export function inDrawingOrder<Element extends { placement: Placement }>(
    elements: readonly Element[],
): Element[] {
    return layers.flatMap((layer) =>
        elements.filter(({ placement }) => placement.layer === layer && !placement.setAside),
    );
}
