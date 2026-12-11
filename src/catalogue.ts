import { monsterFamily } from "@/families/monster";
import type { InterfaceLanguage } from "@/i18n";

// The only file that imports a Family (ADR 0010). Build plan 1.6 adds the catalogue type.
export const families = [monsterFamily] as const;

type CatalogueFamily = (typeof families)[number];

// A Family missing a language's message file fails to compile here.
type FamilyMessages<Language extends InterfaceLanguage> = {
    families: { [F in CatalogueFamily as F["id"]]: F["messages"][Language] };
};

// Each Family's messages in one language under `families.<Family id>`, ready to merge into
// the app's messages.
export function familyMessages<Language extends InterfaceLanguage>(
    language: Language,
): FamilyMessages<Language> {
    return {
        families: Object.fromEntries(
            families.map((family) => [family.id, family.messages[language]]),
        ),
    } as FamilyMessages<Language>;
}
