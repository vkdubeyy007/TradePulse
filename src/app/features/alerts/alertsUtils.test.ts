import { describe, it, expect } from "vitest";
import { hasPriceCrossed } from "./alertsUtils";

describe("Price crossing alerts", () => {
    it("triggers when price crosses above target", () => {
        expect(
            hasPriceCrossed(9800, 10200, 10000, "ABOVE")
        ).toBe(true);
    });

    it("triggers when price crosses below target", () => {
        expect(
            hasPriceCrossed(10200, 9800, 10000, "BELOW")
        ).toBe(true);
    });

    it("triggers when price reaches the target", () => {
        expect(
            hasPriceCrossed(9800, 10000, 10000, "ABOVE")
        ).toBe(true);
    });

    it("does not trigger when price remains below", () => {
        expect(
            hasPriceCrossed(9500, 9800, 10000, "ABOVE")
        ).toBe(false);
    });

    it("does not trigger when price is already above", () => {
        expect(
            hasPriceCrossed(10100, 10500, 10000, "ABOVE")
        ).toBe(false);
    });

    it("does not trigger in the wrong direction", () => {
        expect(
            hasPriceCrossed(10200, 9800, 10000, "ABOVE")
        ).toBe(false);
    });

    it("does not trigger when price remains unchanged", () => {
        expect(
            hasPriceCrossed(10000, 10000, 10000, "ABOVE")
        ).toBe(false);
    });
});