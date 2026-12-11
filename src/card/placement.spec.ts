import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { type Placement, placementSchema } from "./placement";

const placement: Placement = {
    x: 10,
    y: 5,
    width: 80,
    height: 12.5,
    rotation: -3,
    layer: "text",
    setAside: false,
};

const isValid = (value: unknown) => v.is(placementSchema, value);

describe("Placement schema", () => {
    it("accepts a Placement on the card face", () => {
        expect(isValid(placement)).toBe(true);
    });

    it("accepts a Placement in the Set-aside tray", () => {
        expect(isValid({ ...placement, setAside: true })).toBe(true);
    });

    it("accepts an Element hanging off the edge of the Card", () => {
        expect(isValid({ ...placement, x: -20, y: 90, width: 140 })).toBe(true);
    });

    it("accepts a rotation from -180 to 180 degrees", () => {
        expect(isValid({ ...placement, rotation: -180 })).toBe(true);
        expect(isValid({ ...placement, rotation: 180 })).toBe(true);
    });

    it("rejects a rotation beyond half a turn either way", () => {
        expect(isValid({ ...placement, rotation: 181 })).toBe(false);
        expect(isValid({ ...placement, rotation: -181 })).toBe(false);
    });

    it.each(["width", "height"])("rejects a %s of zero or less", (size) => {
        expect(isValid({ ...placement, [size]: 0 })).toBe(false);
        expect(isValid({ ...placement, [size]: -5 })).toBe(false);
    });

    it.each(["x", "y", "width", "height", "rotation"])(
        "rejects a %s that is not a finite number",
        (field) => {
            expect(isValid({ ...placement, [field]: Number.NaN })).toBe(false);
            expect(isValid({ ...placement, [field]: Number.POSITIVE_INFINITY })).toBe(false);
            expect(isValid({ ...placement, [field]: "10" })).toBe(false);
        },
    );

    it("rejects a Layer that does not exist", () => {
        expect(isValid({ ...placement, layer: "foreground" })).toBe(false);
    });

    it("rejects a Placement with no setAside flag", () => {
        const withoutFlag: Partial<Placement> = { ...placement };
        delete withoutFlag.setAside;
        expect(isValid(withoutFlag)).toBe(false);
    });
});
