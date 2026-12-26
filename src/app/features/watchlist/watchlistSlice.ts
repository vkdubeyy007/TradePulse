
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { restorePersistedState } from "../../store/persistenceActions";

interface WatchlistState {
  symbols: string[];
}

const initialState: WatchlistState = {
  symbols: [],
};

const watchlistSlice = createSlice({
  name: "watchlist",
  initialState,
  reducers: {
    toggleWatchlist(
      state,
      action: PayloadAction<string>
    ) {
      const symbol = action.payload;

      if (state.symbols.includes(symbol)) {
        state.symbols = state.symbols.filter(
          (item) => item !== symbol
        );
      } else {
        state.symbols.push(symbol);
      }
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

export const { toggleWatchlist } =
  watchlistSlice.actions;

export default watchlistSlice.reducer;
