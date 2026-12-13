import { artworkElement } from "./artwork";
import { flavorTextElement } from "./flavor-text";
import { nameElement } from "./name";
import { pictureElement } from "./picture";

// The Element kinds that fit every Card Family.
export const sharedElements = [
    nameElement,
    artworkElement,
    flavorTextElement,
    pictureElement,
] as const;
