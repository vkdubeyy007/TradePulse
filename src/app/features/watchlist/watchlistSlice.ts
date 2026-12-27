import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import { restorePersistedState } from "../../store/persistenceActions";

import {
  createInitialWatchlistState,
} from "./watchlistTypes";

import type {
  WatchlistState,
} from "./watchlistTypes";

const initialState = createInitialWatchlistState();

const watchlistSlice = createSlice({
  name: "watchlist",
  initialState,

  reducers: {
    createWatchlist(
      state,
      action: PayloadAction<{
        id: string;
        name: string;
      }>
    ) {
      const { id } = action.payload;
      const name = action.payload.name.trim();

      if (
        !name ||
        state.lists.some(
          (list) =>
            list.id === id ||
            list.name.toLowerCase() === name.toLowerCase()
        )
      ) {
        return;
      }

      state.lists.push({
        id,
        name,
        symbols: [],
      });

      state.activeWatchlistId = id;
    },

    renameWatchlist(
      state,
      action: PayloadAction<{
        id: string;
        name: string;
      }>
    ) {
      const { id } = action.payload;
      const name = action.payload.name.trim();

      const list = state.lists.find(
        (item) => item.id === id
      );

      if (
        !list ||
        !name ||
        state.lists.some(
          (item) =>
            item.id !== id &&
            item.name.toLowerCase() === name.toLowerCase()
        )
      ) {
        return;
      }

      list.name = name;
    },

    deleteWatchlist(
      state,
      action: PayloadAction<string>
    ) {
      state.lists = state.lists.filter(
        (list) => list.id !== action.payload
      );

      if (
        state.activeWatchlistId === action.payload
      ) {
        state.activeWatchlistId =
          state.lists[0]?.id ?? null;
      }
    },

    setActiveWatchlist(
      state,
      action: PayloadAction<string>
    ) {
      if (
        state.lists.some(
          (list) => list.id === action.payload
        )
      ) {
        state.activeWatchlistId = action.payload;
      }
    },

    toggleWatchlist(
      state,
      action: PayloadAction<string>
    ) {
      const list = state.lists.find(
        (item) =>
          item.id === state.activeWatchlistId
      );

      if (!list) return;

      const symbol = action.payload;

      if (list.symbols.includes(symbol)) {
        list.symbols = list.symbols.filter(
          (item) => item !== symbol
        );
      } else {
        list.symbols.push(symbol);
      }
    },

    reorderWatchlist(
      state,
      action: PayloadAction<{
        fromIndex: number;
        toIndex: number;
      }>
    ) {
      const list = state.lists.find(
        (item) =>
          item.id === state.activeWatchlistId
      );

      if (!list) return;

      const { fromIndex, toIndex } = action.payload;

      if (
        !Number.isInteger(fromIndex) ||
        !Number.isInteger(toIndex) ||
        fromIndex < 0 ||
        toIndex < 0 ||
        fromIndex >= list.symbols.length ||
        toIndex >= list.symbols.length ||
        fromIndex === toIndex
      ) {
        return;
      }

      const [symbol] = list.symbols.splice(
        fromIndex,
        1
      );

      list.symbols.splice(toIndex, 0, symbol);
    },

    moveWatchlistSymbol(
      state,
      action: PayloadAction<{
        watchlistId: string;
        symbol: string;
        targetSymbol: string;
      }>
    ) {
      const {
        watchlistId,
        symbol,
        targetSymbol,
      } = action.payload;

      const list = state.lists.find(
        (item) => item.id === watchlistId
      );

      if (!list) return;

      const fromIndex = list.symbols.indexOf(symbol);

      const toIndex =
        list.symbols.indexOf(targetSymbol);

      if (
        fromIndex === -1 ||
        toIndex === -1 ||
        fromIndex === toIndex
      ) {
        return;
      }

      list.symbols.splice(fromIndex, 1);
      list.symbols.splice(toIndex, 0, symbol);
    },

    replaceWatchlists(
      _state,
      action: PayloadAction<WatchlistState>
    ) {
      return action.payload;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(
      restorePersistedState,
      (_state, action) => {
        return action.payload.watchlist;
      }
    );
  },
});

export const {
  createWatchlist,
  renameWatchlist,
  deleteWatchlist,
  setActiveWatchlist,
  toggleWatchlist,
  reorderWatchlist,
  moveWatchlistSymbol,
  replaceWatchlists,
} = watchlistSlice.actions;

export default watchlistSlice.reducer;