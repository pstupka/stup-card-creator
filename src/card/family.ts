// A Card Family as the core Card model sees it (ADR 0008, ADR 0010). The core never names
// a Family. The members ADR 0010 lists beyond these (Element definitions, Presets, samples,
// Family settings) join the interface in the tasks that add their types.
export interface Family {
    readonly id: string;
    // The Card Kinds of this Family, in the order the Kind picker shows them. A Family has at least one.
    readonly cardKinds: readonly [string, ...string[]];
    // The Family's own words, such as Energy Type names, keyed by language ("en", "pl").
    // The catalogue merges them into the app's messages.
    readonly messages: Readonly<Record<string, MessageTree>>;
}

// One message file: nested keys that end in strings.
export interface MessageTree {
    readonly [key: string]: string | MessageTree;
}
