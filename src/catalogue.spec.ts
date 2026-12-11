import { describe, expect, it } from "vitest";
import { families } from "@/catalogue";
import { i18n, interfaceLanguages } from "@/i18n";

describe("catalogue", () => {
    describe.each(families)("the $id Family", (family) => {
        it.each(interfaceLanguages)(
            "has its %s messages merged into the app's under families.<id>",
            (language) => {
                const appMessages = i18n.global.getLocaleMessage(language);
                expect(appMessages.families[family.id]).toEqual(family.messages[language]);
            },
        );
    });
});
