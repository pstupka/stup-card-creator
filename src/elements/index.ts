import { flavorTextElement } from "./flavor-text";
import { nameElement } from "./name";

// The Element kinds that fit every Card Family.
export const sharedElements = [nameElement, flavorTextElement] as const;
