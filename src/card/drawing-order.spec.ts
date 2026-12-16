import { describe, expect, it } from "vitest";
import { inDrawingOrder } from "./drawing-order";
import type { Layer } from "./layer";

const element = (id: string, layer: Layer, setAside = false) => ({
    id,
    placement: { x: 0, y: 0, width: 10, height: 10, rotation: 0, layer, setAside },
});
const drawnIds = (elements: ReturnType<typeof element>[]) =>
    inDrawingOrder(elements).map(({ id }) => id);

describe("Drawing order", () => {
    it("draws Layers from back to front, whatever the list order", () => {
        const elements = [
            element("name", "text"),
            element("sash", "decorations"),
            element("artwork", "pictures"),
            element("frame", "background"),
        ];
        expect(drawnIds(elements)).toEqual(["frame", "artwork", "sash", "name"]);
    });

    it("draws later Elements in front within a Layer", () => {
        const elements = [
            element("first", "text"),
            element("picture", "pictures"),
            element("second", "text"),
            element("third", "text"),
        ];
        expect(drawnIds(elements)).toEqual(["picture", "first", "second", "third"]);
    });

    it("leaves out Elements in the Set-aside tray", () => {
        const elements = [element("name", "text"), element("banner", "decorations", true)];
        expect(drawnIds(elements)).toEqual(["name"]);
    });
});
