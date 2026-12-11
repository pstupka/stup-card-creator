import { describe, expect, it } from "vitest";
import { layers } from "./layer";

describe("Layers", () => {
    // Placements store these ids, and the order is the drawing order.
    it("are Background, Pictures, Decorations and Text, from back to front", () => {
        expect(layers).toEqual(["background", "pictures", "decorations", "text"]);
    });
});
