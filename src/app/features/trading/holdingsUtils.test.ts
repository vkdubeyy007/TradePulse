import {
    describe,
    it,
    expect,
} from "vitest";
import {
    sortHoldingSymbols,
} from "./holdingsUtils";

const holdings = {
    TCS: {
        quantity: 10,
        totalCostPaise: 3400000,
    },

    INFY: {
        quantity: 5,
        totalCostPaise: 825000,
    },

    RELIANCE: {
        quantity: 20,
        totalCostPaise: 2500000,
    },
};

const entities = {
    TCS: { pricePaise: 345000 },
    INFY: { pricePaise: 162000 },
    RELIANCE: { pricePaise: 128500 },
};

describe("Holdings sorting", () => {
    it("sorts holdings by descending P&L", () => {
        expect(
            sortHoldingSymbols(
                holdings,
                entities,
                "pnl"
            )
        ).toEqual([
            "RELIANCE",
            "TCS",
            "INFY",
        ]);
    });

    it("sorts holdings alphabetically by symbol", () => {
        expect(
            sortHoldingSymbols(
                holdings,
                entities,
                "symbol"
            )
        ).toEqual([
            "INFY",
            "RELIANCE",
            "TCS",
        ]);
    });

    it("sorts holdings by descending current value", () => {
        expect(
            sortHoldingSymbols(
                holdings,
                entities,
                "currentValue"
            )
        ).toEqual([
            "TCS",
            "RELIANCE",
            "INFY",
        ]);
    });

    it("reorders holdings when market prices change", () => {
        const updatedEntities = {
            ...entities,
            TCS: { pricePaise: 360000 },
        };

        expect(
            sortHoldingSymbols(
                holdings,
                updatedEntities,
                "pnl"
            )
        ).toEqual([
            "TCS",
            "RELIANCE",
            "INFY",
        ]);
    });

    it("returns an empty list when no holdings exist", () => {
        expect(
            sortHoldingSymbols(
                {},
                entities,
                "pnl"
            )
        ).toEqual([]);
    });

    it("does not mutate original holdings", () => {
        const original = structuredClone(holdings);

        sortHoldingSymbols(
            holdings,
            entities,
            "pnl"
        );

        expect(holdings).toEqual(original);
    });

    it("uses invested value when market data is missing", () => {
        expect(
            sortHoldingSymbols(
                holdings,
                {},
                "pnl"
            )
        ).toEqual([
            "INFY",
            "RELIANCE",
            "TCS",
        ]);
    });
});