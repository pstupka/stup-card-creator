import { type Card as AnyCard, createCardSchema } from "@/card/card-schema";
import type { Catalogue } from "@/card/catalogue";
import { sharedElements } from "@/elements";
import { monsterFamily } from "@/families/monster";
import type { InterfaceLanguage } from "@/i18n";

// The only file that imports a Family (ADR 0010).
const families = [monsterFamily] as const;

type CatalogueFamily = (typeof families)[number];
type FamilyId = CatalogueFamily["id"];

// The app's catalogue: the shared Element kinds, then each Family's own. `satisfies` keeps the
// exact type of each one, which the Card type below is made from.
export const catalogue = {
    families,
    elements: [...sharedElements, ...families.flatMap((family) => family.elements)],
} satisfies Catalogue<FamilyId>;

// A stored Card with the app's own Card Kinds, Element kinds and Family settings.
export const cardSchema = createCardSchema(catalogue);

export type Card = AnyCard<typeof catalogue>;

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
