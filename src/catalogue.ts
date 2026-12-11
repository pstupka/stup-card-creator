import type { Catalogue } from "@/card/catalogue";
import { monsterFamily } from "@/families/monster";
import type { InterfaceLanguage } from "@/i18n";

// The only file that imports a Family (ADR 0010).
const families = [monsterFamily] as const;

type CatalogueFamily = (typeof families)[number];
type FamilyId = CatalogueFamily["id"];

// The app's catalogue: Element kinds from `elements/` (none yet), then each Family's own.
export const catalogue: Catalogue<FamilyId> = {
    families,
    elements: families.flatMap((family) => family.elements),
};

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
