import { artworkElement } from "./artwork";
import { builtInIconElement } from "./built-in-icon";
import { cornerSashElement } from "./corner-sash";
import { flavorTextElement } from "./flavor-text";
import { freeTextElement } from "./free-text";
import { nameElement } from "./name";
import { pictureElement } from "./picture";

// The Element kinds that fit every Card Family.
export const sharedElements = [
    nameElement,
    artworkElement,
    flavorTextElement,
    freeTextElement,
    builtInIconElement,
    pictureElement,
    cornerSashElement,
] as const;
