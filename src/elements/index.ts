import { artworkElement } from "./artwork";
import { bannerElement } from "./banner";
import { builtInIconElement } from "./built-in-icon";
import { cornerFlourishesElement } from "./corner-flourishes";
import { cornerSashElement } from "./corner-sash";
import { dividerElement } from "./divider";
import { flavorTextElement } from "./flavor-text";
import { freeTextElement } from "./free-text";
import { innerFrameElement } from "./inner-frame";
import { nameElement } from "./name";
import { pictureElement } from "./picture";
import { scatterPackElement } from "./scatter-pack";
import { serialNumberStampElement } from "./serial-number-stamp";
import { signatureElement } from "./signature";
import { speechBubbleElement } from "./speech-bubble";
import { starRatingElement } from "./star-rating";
import { thoughtBubbleElement } from "./thought-bubble";

// The Element kinds that fit every Card Family.
export const sharedElements = [
    nameElement,
    artworkElement,
    flavorTextElement,
    freeTextElement,
    builtInIconElement,
    pictureElement,
    cornerSashElement,
    bannerElement,
    speechBubbleElement,
    thoughtBubbleElement,
    dividerElement,
    cornerFlourishesElement,
    innerFrameElement,
    scatterPackElement,
    signatureElement,
    serialNumberStampElement,
    starRatingElement,
] as const;
