// The four Layers an Element is drawn in, from back to front (ADR 0006). Placements store
// these ids, so they never change. Within a Layer, later Elements in the Card's list are
// drawn in front.
export const layers = ["background", "pictures", "decorations", "text"] as const;

export type Layer = (typeof layers)[number];
