import { watchEffect } from "vue";
import { createI18n } from "vue-i18n";
import en, { type MessageSchema } from "./messages/en";
import pl from "./messages/pl";

export const interfaceLanguages = ["en", "pl"] as const;
export type InterfaceLanguage = (typeof interfaceLanguages)[number];
export type { MessageSchema };

export const i18n = createI18n<[MessageSchema], InterfaceLanguage, false>({
    legacy: false,
    // Build plan 2.10 replaces this with the saved choice or the browser language.
    locale: "en",
    fallbackLocale: "en",
    messages: { en, pl },
});

// Keeps the page title and <html lang> in the Interface language.
export function syncDocumentWithInterfaceLanguage() {
    watchEffect(() => {
        document.documentElement.lang = i18n.global.locale.value;
        document.title = i18n.global.t("app.name");
    });
}
