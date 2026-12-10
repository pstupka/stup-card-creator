import { describe, expect, it } from "vitest";
import { i18n, interfaceLanguages } from "@/i18n";

// Every message key as a dotted path, for example "app.name".
function keyPaths(messages: object, prefix = ""): string[] {
    return Object.entries(messages).flatMap(([key, value]) => {
        const path = prefix ? `${prefix}.${key}` : key;
        return value !== null && typeof value === "object" ? keyPaths(value, path) : [path];
    });
}

describe("message files", () => {
    const keysByLanguage = Object.fromEntries(
        interfaceLanguages.map((language) => [
            language,
            new Set(keyPaths(i18n.global.getLocaleMessage(language))),
        ]),
    );
    const allKeys = new Set(Object.values(keysByLanguage).flatMap((keys) => [...keys]));

    it.each(interfaceLanguages)(
        "%s has every message key that another language has",
        (language) => {
            const missing = [...allKeys].filter((key) => !keysByLanguage[language]!.has(key));
            expect(missing).toEqual([]);
        },
    );
});
