import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../store/store";
import { marketSelectors } from "./marketSlice";
import { initialStocks } from "./marketData";
import {
  selectActiveWatchlistSymbols,
} from "../watchlist/watchlistSelectors";

const EMPTY_SYMBOLS: string[] = [];

const stockNames = new Map(
  initialStocks.map((stock) => [
    stock.symbol,
    stock.name.toLowerCase(),
  ])
);

const selectMarketIds = (state: RootState) =>
  marketSelectors.selectIds(state.market);

export const selectFilteredSymbols = createSelector(
  [
    selectMarketIds,

    (
      state: RootState,
      _search: string,
      watchlistOnly: boolean
    ) =>
      watchlistOnly
        ? selectActiveWatchlistSymbols(state)
        : EMPTY_SYMBOLS,

    (_state: RootState, search: string) =>
      search.trim().toLowerCase(),

    (
      _state: RootState,
      _search: string,
      watchlistOnly: boolean
    ) => watchlistOnly,
  ],

  (marketIds, watchlist, search, watchlistOnly) => {
    const availableSymbols = new Set(marketIds);

    const sourceSymbols = watchlistOnly
      ? watchlist
      : marketIds;

    return sourceSymbols.filter((symbol) => {
      if (!availableSymbols.has(symbol)) {
        return false;
      }

      const name = stockNames.get(symbol) ?? "";

      return (
        symbol.toLowerCase().includes(search) ||
        name.includes(search)
      );
    });
  }
);