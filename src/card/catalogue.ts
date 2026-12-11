import type { ElementDefinition } from "./element-definition";
import type { Family } from "./family";

// Every Card Family and every Element kind the app knows: the shared Element kinds and each
// Family's own, joined into one list. It is an ordinary argument, not a global, so tests can
// pass a small catalogue of their own (ADR 0010).
export interface Catalogue<FamilyId extends string = string> {
    readonly families: readonly (Family & { readonly id: FamilyId })[];
    readonly elements: readonly ElementDefinition<FamilyId>[];
}
