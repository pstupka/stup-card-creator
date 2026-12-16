import type * as v from "valibot";
import type { ElementDefinition } from "./element-definition";
import type { Preset } from "./preset";
import type { SampleCard } from "./sample-card";

// A Card Family as the core Card model sees it (ADR 0008, ADR 0010). The core never names
// a Family.
export interface Family {
    readonly id: string;
    // The Card Kinds of this Family, in the order the Kind picker shows them. A Family has at least one.
    readonly cardKinds: readonly [string, ...string[]];
    // The Family's own words, such as Energy Type names, keyed by language ("en", "pl").
    // The catalogue merges them into the app's messages.
    readonly messages: Readonly<Record<string, MessageTree>>;
    // The shape of this Family's Family settings, stored on each of its Cards.
    readonly settingsSchema: v.GenericSchema;
    // The kinds of Element only this Family has, such as the Attack. Kinds that fit every
    // Family live in `elements/`.
    readonly elements: readonly ElementDefinition[];
    // Every Card Kind has at least one. Its first is the default, which new Cards start from.
    readonly presets: readonly Preset[];
    // Every Card Kind has at least one, and its first gives new Cards their content. Every Preset
    // has at least one too, which gives its slots their default content.
    readonly samples: readonly SampleCard[];
}

// One message file: nested keys that end in strings.
export interface MessageTree {
    readonly [key: string]: string | MessageTree;
}
