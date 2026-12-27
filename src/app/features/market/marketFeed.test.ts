import {
    describe,
    it,
    expect,
    vi,
    afterEach,
} from "vitest";

import {
    generatePriceUpdates,
} from "../../services/marketFeed";

import { initialStocks } from "./marketData";

import reducer, {
    updatePrices,
} from "./marketSlice";

afterEach(() => {
    vi.restoreAllMocks();
});

describe("Market feed", () => {
    it("contains all ten required stocks", () => {
        const symbols = initialStocks.map(
            (stock) => stock.symbol
        );

        expect(symbols).toHaveLength(10);

        expect([...symbols].sort()).toEqual([
            "RELIANCE",
            "TCS",
            "INFY",
            "HDFCBANK",
            "ICICIBANK",
            "SBIN",
            "ITC",
            "LT",
            "BHARTIARTL",
            "AXISBANK",
        ].sort());
    });

    it("returns no updates for an empty market", () => {
        expect(generatePriceUpdates([]))
            .toEqual([]);
    });

    it("generates one valid stock update per tick", () => {
        const updates =
            generatePriceUpdates(initialStocks);

        expect(updates).toHaveLength(1);

        expect(
            Number.isSafeInteger(updates[0].pricePaise)
        ).toBe(true);

        expect(updates[0].pricePaise)
            .toBeGreaterThan(0);

        expect(
            initialStocks.some(
                (stock) =>
                    stock.symbol === updates[0].symbol
            )
        ).toBe(true);
    });

    it("detects an upward price movement", () => {
        const state = reducer(
            undefined,
            { type: "@@INIT" }
        );

        const stock = initialStocks[0];

        const nextState = reducer(
            state,
            updatePrices([{
                symbol: stock.symbol,
                pricePaise: stock.pricePaise + 100,
            }])
        );

        expect(
            nextState.entities[stock.symbol]?.tickDirection
        ).toBe("UP");
    });

    it("detects a downward price movement", () => {
        const state = reducer(
            undefined,
            { type: "@@INIT" }
        );

        const stock = initialStocks[0];

        const nextState = reducer(
            state,
            updatePrices([{
                symbol: stock.symbol,
                pricePaise: stock.pricePaise - 100,
            }])
        );

        expect(
            nextState.entities[stock.symbol]?.tickDirection
        ).toBe("DOWN");
    });

    it("ignores invalid and unchanged prices", () => {
        const state = reducer(
            undefined,
            { type: "@@INIT" }
        );

        const stock = initialStocks[0];

        const nextState = reducer(
            state,
            updatePrices([
                {
                    symbol: stock.symbol,
                    pricePaise: -100,
                },
                {
                    symbol: stock.symbol,
                    pricePaise: stock.pricePaise,
                },
            ])
        );

        expect(nextState).toBe(state);
    });

    it("preserves unchanged stock references", () => {
        const state = reducer(
            undefined,
            { type: "@@INIT" }
        );

        const firstStock = initialStocks[0];
        const secondStock = initialStocks[1];

        const nextState = reducer(
            state,
            updatePrices([{
                symbol: firstStock.symbol,
                pricePaise: firstStock.pricePaise + 100,
            }])
        );

        expect(
            nextState.entities[secondStock.symbol]
        ).toBe(
            state.entities[secondStock.symbol]
        );
    });

    it("handles 600 consecutive simulated ticks", () => {
        vi.spyOn(Math, "random")
            .mockReturnValue(0.75);

        let state = reducer(
            undefined,
            { type: "@@INIT" }
        );

        for (let index = 0; index < 600; index++) {
            const stocks = Object.values(
                state.entities
            ).filter(
                (stock) => stock !== undefined
            );

            state = reducer(
                state,
                updatePrices(
                    generatePriceUpdates(stocks)
                )
            );
        }

        expect(state.ids).toHaveLength(10);

        expect(
            Object.values(state.entities).every(
                (stock) =>
                    !!stock &&
                    Number.isSafeInteger(stock.pricePaise) &&
                    stock.pricePaise > 0
            )
        ).toBe(true);
    });
});