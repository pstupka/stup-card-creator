import type { Placement } from "./placement";

// One of a Preset's places for an Element.
export interface PresetSlot {
    // Unique within the Preset. The Element that fills the slot stores it, so Reset to Preset can
    // tell two Attacks apart. An id means the same slot in every Preset of a Card Kind, so a Card
    // can move between them.
    readonly id: string;
    // The Element kind it holds.
    readonly kind: string;
    readonly placement: Readonly<Placement>;
}

// A starting Layout for Cards of one Card Kind: which Elements they have, and where (ADR 0003,
// ADR 0009). It holds no content: that comes from the sample Card made with it.
export interface Preset {
    // Cards store this id.
    readonly id: string;
    readonly cardKind: string;
    // In the order a new Card lists its Elements.
    readonly slots: readonly PresetSlot[];
}
