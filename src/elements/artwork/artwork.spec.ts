import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { artworkContentSchema, defaultArtworkFraming } from "./definition";

const isValid = (value: unknown) => v.is(artworkContentSchema, value);

const sirSnoozles = {
    imageId: "3f2b9c1e-7d4a-4e8b-9a61-0c5d2e8f4b17",
    framing: defaultArtworkFraming,
};

describe("Artwork content", () => {
    it("accepts the id of a stored image", () => {
        expect(isValid(sirSnoozles)).toBe(true);
    });

    // An Artwork with no image yet shows as an empty drop target.
    it("accepts no image yet, as null", () => {
        expect(isValid({ ...sirSnoozles, imageId: null })).toBe(true);
    });

    it("rejects an empty id, an id that isn't a string, or no imageId", () => {
        expect(isValid({ ...sirSnoozles, imageId: "" })).toBe(false);
        expect(isValid({ ...sirSnoozles, imageId: 7 })).toBe(false);
        expect(isValid({ framing: defaultArtworkFraming })).toBe(false);
    });

    it("starts centred, just filling its box", () => {
        expect(defaultArtworkFraming).toEqual({ x: 50, y: 50, zoom: 1 });
    });

    it("accepts framing panned off-centre and zoomed in", () => {
        expect(isValid({ ...sirSnoozles, framing: { x: 20, y: 75, zoom: 2.5 } })).toBe(true);
    });

    // The renderer clamps framing so the image still covers its box; the Editor's limits
    // aren't the stored schema's (ADR 0011).
    it("accepts framing past the image's edge or zoomed below filling the box", () => {
        expect(isValid({ ...sirSnoozles, framing: { x: -10, y: 130, zoom: 0.5 } })).toBe(true);
    });

    it("rejects a zoom of zero or less", () => {
        expect(isValid({ ...sirSnoozles, framing: { x: 50, y: 50, zoom: 0 } })).toBe(false);
        expect(isValid({ ...sirSnoozles, framing: { x: 50, y: 50, zoom: -1 } })).toBe(false);
    });

    it("rejects framing values that aren't finite numbers", () => {
        expect(isValid({ ...sirSnoozles, framing: { x: "50", y: 50, zoom: 1 } })).toBe(false);
        expect(isValid({ ...sirSnoozles, framing: { x: 50, y: NaN, zoom: 1 } })).toBe(false);
        expect(isValid({ ...sirSnoozles, framing: { x: 50, y: 50, zoom: Infinity } })).toBe(false);
    });

    it.each(["x", "y", "zoom"])("rejects framing with no %s", (field) => {
        const framing: Record<string, unknown> = { ...defaultArtworkFraming };
        delete framing[field];
        expect(isValid({ ...sirSnoozles, framing })).toBe(false);
    });

    it("rejects an Artwork with no framing", () => {
        expect(isValid({ imageId: sirSnoozles.imageId })).toBe(false);
    });
});
