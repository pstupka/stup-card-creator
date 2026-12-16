import * as v from "valibot";
import { cardSchemaVersion } from "./card-schema";

export type ReadCardResult<StoredCard> =
    | { status: "ok"; card: StoredCard }
    // Saved by a newer version of the app, so the user needs to update, not repair the file.
    | { status: "newer-version" }
    // Not a Card, or a damaged one.
    | { status: "unreadable" };

const newerCardSchema = v.object({
    schemaVersion: v.pipe(v.number(), v.integer(), v.gtValue(cardSchemaVersion)),
});

// The one way any stored Card is read, from IndexedDB or a Backup (ADR 0010). `schema` is the one
// `createCardSchema` built. Once the app is released, migrations from older versions run here,
// before the Card is validated.
export function readCard<StoredCard>(
    schema: v.GenericSchema<unknown, StoredCard>,
    stored: unknown,
): ReadCardResult<StoredCard> {
    if (v.is(newerCardSchema, stored)) return { status: "newer-version" };
    const result = v.safeParse(schema, stored);
    return result.success ? { status: "ok", card: result.output } : { status: "unreadable" };
}
