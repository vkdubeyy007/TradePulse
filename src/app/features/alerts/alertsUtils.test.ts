import { describe, it, expect } from "vitest";
import { hasPriceCrossed } from "./alertsUtils";
import {
    getNewlyTriggeredAlerts,
} from "./alertsUtils";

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

describe("Alert notification transitions", () => {
    const activeAlert = {
        id: "alert-1",
        status: "ACTIVE",
    };

    const triggeredAlert = {
        id: "alert-1",
        status: "TRIGGERED",
    };

    it("detects a newly triggered alert", () => {
        expect(
            getNewlyTriggeredAlerts(
                [activeAlert],
                [triggeredAlert]
            )
        ).toEqual([triggeredAlert]);
    });

    it("detects multiple simultaneous alerts", () => {
        const previous = [
            { id: "1", status: "ACTIVE" },
            { id: "2", status: "ACTIVE" },
        ];

        const current = [
            { id: "1", status: "TRIGGERED" },
            { id: "2", status: "TRIGGERED" },
        ];

        expect(
            getNewlyTriggeredAlerts(previous, current)
        ).toHaveLength(2);
    });

    it("does not notify previously triggered alerts again", () => {
        expect(
            getNewlyTriggeredAlerts(
                [triggeredAlert],
                [triggeredAlert]
            )
        ).toEqual([]);
    });

    it("does not replay restored triggered alerts", () => {
        expect(
            getNewlyTriggeredAlerts(
                [],
                [triggeredAlert]
            )
        ).toEqual([]);
    });

    it("does not notify deleted alerts", () => {
        expect(
            getNewlyTriggeredAlerts(
                [activeAlert],
                []
            )
        ).toEqual([]);
    });
});