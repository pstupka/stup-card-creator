import type { CardLanguage } from "./card-language";
import type { Card } from "./card-schema";

// One sample Card, written in each Card language. Both versions have the same id and Elements;
// only the words differ.
export type SampleCard = Readonly<Record<CardLanguage, Card>>;
