// A Card Family as the core Card model sees it (ADR 0008, ADR 0010). The core never names
// a Family. The members ADR 0010 lists beyond these (Element definitions, Presets, samples,
// Family settings, message files) join the interface in the tasks that add their types.
export interface Family {
    readonly id: string;
    // The Card Kinds of this Family, in the order the Kind picker shows them. A Family has at least one.
    readonly cardKinds: readonly [string, ...string[]];
}
