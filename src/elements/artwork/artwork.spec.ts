import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { artworkContentSchema } from "./definition";

const isValid = (value: unknown) => v.is(artworkContentSchema, value);

describe("Artwork content", () => {
    it("accepts the id of a stored image", () => {
        expect(isValid({ imageId: "3f2b9c1e-7d4a-4e8b-9a61-0c5d2e8f4b17" })).toBe(true);
    });

    // An Artwork with no image yet shows as an empty drop target.
    it("accepts no image yet, as null", () => {
        expect(isValid({ imageId: null })).toBe(true);
    });

    it("rejects an empty id, an id that isn't a string, or no imageId", () => {
        expect(isValid({ imageId: "" })).toBe(false);
        expect(isValid({ imageId: 7 })).toBe(false);
        expect(isValid({})).toBe(false);
    });
});
