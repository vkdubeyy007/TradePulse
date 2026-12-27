
import { describe, it, expect } from "vitest";

import tradingReducer, {
    executeOrder,
    resetWallet,
} from "./tradingSlice";

import type { Order } from "./tradingTypes";

function createOrder(
    overrides: Partial<Order> = {}
): Order {
    const order: Order = {
        id: "order-1",
        symbol: "TCS",
        side: "BUY",
        quantity: 10,
        pricePaise: 10000,
        totalPaise: 100000,
        executedAt: "2026-12-27T10:00:00Z",
        status: "EXECUTED",
        ...overrides,
    };

    return {
        ...order,
        totalPaise: order.quantity * order.pricePaise,
    };
}

describe("Trading engine", () => {
    const initialState = tradingReducer(undefined, {
        type: "test/init",
    });

    it("initializes wallet with Rs. 10 lakh", () => {
        expect(initialState.balancePaise).toBe(100000000);
        expect(initialState.holdings).toEqual({});
        expect(initialState.orders).toHaveLength(0);
    });

    it("executes a valid BUY order", () => {
        const state = tradingReducer(
            initialState,
            executeOrder(createOrder())
        );

        expect(state.balancePaise).toBe(99900000);
        expect(state.holdings.TCS.quantity).toBe(10);
        expect(state.holdings.TCS.totalCostPaise)
            .toBe(100000);
        expect(state.orders).toHaveLength(1);
    });

    it("calculates weighted average purchase cost", () => {
        const firstState = tradingReducer(
            initialState,
            executeOrder(createOrder())
        );

        const secondState = tradingReducer(
            firstState,
            executeOrder(
                createOrder({
                    id: "order-2",
                    quantity: 20,
                    pricePaise: 13000,
                })
            )
        );

        const holding = secondState.holdings.TCS;

        expect(holding.quantity).toBe(30);
        expect(holding.totalCostPaise).toBe(360000);

        expect(
            holding.totalCostPaise / holding.quantity
        ).toBe(12000);
    });

    it("executes a partial SELL order", () => {
        const boughtState = tradingReducer(
            initialState,
            executeOrder(createOrder())
        );

        const soldState = tradingReducer(
            boughtState,
            executeOrder(
                createOrder({
                    id: "order-2",
                    side: "SELL",
                    quantity: 5,
                    pricePaise: 14000,
                })
            )
        );

        expect(soldState.balancePaise).toBe(99970000);
        expect(soldState.holdings.TCS.quantity).toBe(5);
        expect(soldState.holdings.TCS.totalCostPaise)
            .toBe(50000);
        expect(soldState.orders).toHaveLength(2);
    });

    it("removes a fully sold holding", () => {
        const boughtState = tradingReducer(
            initialState,
            executeOrder(createOrder())
        );

        const soldState = tradingReducer(
            boughtState,
            executeOrder(
                createOrder({
                    id: "order-2",
                    side: "SELL",
                    quantity: 10,
                })
            )
        );

        expect(soldState.holdings.TCS).toBeUndefined();
        expect(soldState.balancePaise).toBe(100000000);
    });

    it("rejects insufficient wallet balance", () => {
        const state = tradingReducer(
            initialState,
            executeOrder(
                createOrder({
                    quantity: 1000000,
                })
            )
        );

        expect(state).toEqual(initialState);
    });

    it("rejects selling unowned shares", () => {
        const state = tradingReducer(
            initialState,
            executeOrder(
                createOrder({
                    side: "SELL",
                })
            )
        );

        expect(state).toEqual(initialState);
    });

    it("rejects negative quantity", () => {
        const state = tradingReducer(
            initialState,
            executeOrder(
                createOrder({
                    quantity: -5,
                })
            )
        );

        expect(state).toEqual(initialState);
    });

    it("rejects fractional quantity", () => {
        const state = tradingReducer(
            initialState,
            executeOrder(
                createOrder({
                    quantity: 2.5,
                })
            )
        );

        expect(state).toEqual(initialState);
    });

    it("rejects zero quantity", () => {
        const state = tradingReducer(
            initialState,
            executeOrder(
                createOrder({
                    quantity: 0,
                })
            )
        );

        expect(state).toEqual(initialState);
    });

    it("prevents duplicate order execution", () => {
        const order = createOrder();

        const firstState = tradingReducer(
            initialState,
            executeOrder(order)
        );

        const secondState = tradingReducer(
            firstState,
            executeOrder(order)
        );

        expect(secondState).toEqual(firstState);
        expect(secondState.orders).toHaveLength(1);
    });

    it("rejects an incorrect transaction total", () => {
        const order = {
            ...createOrder(),
            totalPaise: 1,
        };

        const state = tradingReducer(
            initialState,
            executeOrder(order)
        );

        expect(state).toEqual(initialState);
    });

    it("resets wallet and transaction history", () => {
        const boughtState = tradingReducer(
            initialState,
            executeOrder(createOrder())
        );

        const state = tradingReducer(
            boughtState,
            resetWallet()
        );

        expect(state).toEqual(initialState);
    });
});
