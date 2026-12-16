import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { cardSchemaVersion } from "./card-schema";
import { readCard } from "./read-card";

// Stands in for a Card schema: `card-schema.spec.ts` covers what a real one accepts.
const schema = v.object({ schemaVersion: v.literal(cardSchemaVersion), title: v.string() });

describe("readCard", () => {
    it("gives the Card when it fits the schema", () => {
        const card = { schemaVersion: cardSchemaVersion, title: "Sir Snoozles" };
        expect(readCard(schema, card)).toEqual({ status: "ok", card });
    });

    // Its shape may have changed too, so it must not be reported as damaged.
    it("tells a Card from a newer version of the app apart from a damaged one", () => {
        const card = { schemaVersion: cardSchemaVersion + 1, heading: "Sir Snoozles" };
        expect(readCard(schema, card)).toEqual({ status: "newer-version" });
    });

    it.each([
        { schemaVersion: cardSchemaVersion, title: 7 },
        { schemaVersion: 1.5, title: "No such version" },
        { title: "No version" },
        "not a Card",
        null,
    ])("reports %j as unreadable", (stored) => {
        expect(readCard(schema, stored)).toEqual({ status: "unreadable" });
    });
});
