import type { ThemeValues } from "./theme";

// A Ready-made Theme never changes once it ships. A redesign is a new one with the next version
// in its id ("sunset-v2"), and the old one stays for the Cards that name it (ADR 0007).
export interface ReadyMadeTheme {
    readonly id: `${string}-v${number}`;
    readonly values: Readonly<ThemeValues>;
}

// What a new Card starts with, and what a Card that names an unknown Theme id falls back to.
// A grey placeholder until task 4.7 adds the real Ready-made Themes.
export const defaultReadyMadeTheme: ReadyMadeTheme = {
    id: "placeholder-v1",
    values: {
        frame: { type: "solid", color: "#9a9a9a" },
        background: { type: "solid", color: "#f2f2f2" },
        font: "card-font-1",
    },
};

// Every Ready-made Theme ever shipped.
export const readyMadeThemes: readonly ReadyMadeTheme[] = [defaultReadyMadeTheme];
