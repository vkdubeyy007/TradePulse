import {
    describe,
    it,
    expect,
} from "vitest";

import reducer, {
    createWatchlist,
    renameWatchlist,
    deleteWatchlist,
    toggleWatchlist,
    setActiveWatchlist,
    moveWatchlistSymbol,
} from "./watchlistSlice";

import {
    parseWatchlistState,
} from "./watchlistPersistence";

function getInitialState() {
    return reducer(undefined, { type: "@@INIT" });
}

describe("Watchlist management", () => {
    it("creates a new watchlist", () => {
        const state = reducer(
            getInitialState(),
            createWatchlist({
                id: "banking",
                name: "Banking",
            })
        );

        expect(state.lists).toHaveLength(2);

        expect(state.activeWatchlistId)
            .toBe("banking");
    });

    it("prevents duplicate watchlist names", () => {
        const state = reducer(
            getInitialState(),
            createWatchlist({
                id: "duplicate",
                name: "My Watchlist",
            })
        );

        expect(state.lists).toHaveLength(1);
    });

    it("renames a watchlist", () => {
        const state = reducer(
            getInitialState(),
            renameWatchlist({
                id: "default",
                name: "IT Stocks",
            })
        );

        expect(state.lists[0].name)
            .toBe("IT Stocks");
    });

    it("deletes a watchlist", () => {
        const state = reducer(
            getInitialState(),
            deleteWatchlist("default")
        );

        expect(state.lists).toEqual([]);

        expect(state.activeWatchlistId).toBeNull();
    });

    it("adds and removes stocks", () => {
        const added = reducer(
            getInitialState(),
            toggleWatchlist("TCS")
        );

        expect(added.lists[0].symbols)
            .toEqual(["TCS"]);

        const removed = reducer(
            added,
            toggleWatchlist("TCS")
        );

        expect(removed.lists[0].symbols)
            .toEqual([]);
    });

    it("keeps watchlist stocks independent", () => {
        let state = reducer(
            getInitialState(),
            toggleWatchlist("TCS")
        );

        state = reducer(
            state,
            createWatchlist({
                id: "banking",
                name: "Banking",
            })
        );

        state = reducer(
            state,
            toggleWatchlist("SBIN")
        );

        state = reducer(
            state,
            setActiveWatchlist("default")
        );

        expect(state.lists[0].symbols)
            .toEqual(["TCS"]);

        expect(state.lists[1].symbols)
            .toEqual(["SBIN"]);
    });

    it("reorders stocks by symbol", () => {
        let state = getInitialState();

        for (const symbol of ["TCS", "INFY", "SBIN"]) {
            state = reducer(
                state,
                toggleWatchlist(symbol)
            );
        }

        state = reducer(
            state,
            moveWatchlistSymbol({
                watchlistId: "default",
                symbol: "SBIN",
                targetSymbol: "TCS",
            })
        );

        expect(state.lists[0].symbols)
            .toEqual(["SBIN", "TCS", "INFY"]);
    });

    it("migrates the original watchlist structure", () => {
        const result = parseWatchlistState({
            symbols: ["TCS", "INFY"],
        });

        expect(result?.lists[0].symbols)
            .toEqual(["TCS", "INFY"]);

        expect(result?.activeWatchlistId)
            .toBe("default");
    });

    it("rejects invalid persisted watchlist data", () => {
        expect(
            parseWatchlistState({
                lists: "invalid",
            })
        ).toBeNull();
    });
});