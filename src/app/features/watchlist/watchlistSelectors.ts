import type { RootState } from "../../store/store";

const EMPTY_SYMBOLS: string[] = [];

export const selectWatchlists = (state: RootState) =>
    state.watchlist.lists;

export const selectActiveWatchlistId = (
    state: RootState
) => state.watchlist.activeWatchlistId;

export const selectActiveWatchlist = (
    state: RootState
) =>
    state.watchlist.lists.find(
        (list) =>
            list.id === state.watchlist.activeWatchlistId
    );

export const selectActiveWatchlistSymbols = (
    state: RootState
) =>
    selectActiveWatchlist(state)?.symbols ??
    EMPTY_SYMBOLS;