import { defaultReadyMadeTheme, readyMadeThemes } from "./ready-made-theme";
import type { ThemeOverrides, ThemeValues } from "./theme";

// The Theme values a Card is drawn with: its Ready-made Theme's, with the user's overrides on top.
// An unknown id gets the default Ready-made Theme and keeps the overrides (ADR 0007). Tests pass
// their own list of Themes.
export function resolveTheme(
    readyMadeThemeId: string,
    overrides: ThemeOverrides,
    themes = readyMadeThemes,
): ThemeValues {
    const { values } =
        themes.find((theme) => theme.id === readyMadeThemeId) ?? defaultReadyMadeTheme;
    // Not a spread: an override left as `undefined` would erase the Theme's value.
    return {
        frame: overrides.frame ?? values.frame,
        background: overrides.background ?? values.background,
        font: overrides.font ?? values.font,
    };
}
