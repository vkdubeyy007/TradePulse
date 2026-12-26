
import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../store/store";
import { marketSelectors } from "./marketSlice";

const selectMarketIds = (state: RootState) =>
  marketSelectors.selectIds(state.market);

const selectWatchlistSymbols = (state: RootState) =>
  state.watchlist.symbols;

const selectStockCatalog = createSelector(
  [selectMarketIds],
  (symbols) => {
    const catalog = new Map(
      initialStocks.map((stock) => [
        stock.symbol,
        stock.name.toLowerCase(),
      ])
    );

    return symbols.map((symbol) => ({
      symbol,
      name: catalog.get(symbol) ?? "",
    }));
  }
);

import { initialStocks } from "./marketData";

export const selectFilteredSymbols = createSelector(
  [
    selectStockCatalog,
    selectWatchlistSymbols,
    (_state: RootState, search: string) =>
      search.trim().toLowerCase(),
    (
      _state: RootState,
      _search: string,
      watchlistOnly: boolean
    ) => watchlistOnly,
  ],
  (stocks, watchlist, search, watchlistOnly) => {
    const watchedSymbols = new Set(watchlist);

    return stocks
      .filter((stock) => {
        const matchesSearch =
          stock.symbol.toLowerCase().includes(search) ||
          stock.name.includes(search);

        const matchesWatchlist =
          !watchlistOnly ||
          watchedSymbols.has(stock.symbol);

        return matchesSearch && matchesWatchlist;
      })
      .map((stock) => stock.symbol);
  }
);
