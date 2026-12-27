import {
  createEntityAdapter,
  createSlice,
} from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Stock, PriceUpdate } from "./marketTypes";
import { initialStocks } from "./marketData";

const marketAdapter = createEntityAdapter<Stock, string>({
  selectId: (stock) => stock.symbol,
});

const initialState = marketAdapter.setAll(
  marketAdapter.getInitialState(),
  initialStocks
);

const marketSlice = createSlice({
  name: "market",
  initialState,
  reducers: {
    updatePrices(
      state,
      action: PayloadAction<PriceUpdate[]>
    ) {
      action.payload.forEach((update) => {
        const stock = state.entities[update.symbol];

        if (!stock) {
          return;
        }

        const previousPrice = stock.pricePaise;
        const nextPrice = update.pricePaise;

        if (
          !Number.isSafeInteger(nextPrice) ||
          nextPrice <= 0 ||
          previousPrice === nextPrice
        ) {
          return;
        }

        stock.tickDirection =
          nextPrice > previousPrice ? "UP" : "DOWN";

        stock.tickVersion =
          (stock.tickVersion ?? 0) + 1;

        stock.pricePaise = nextPrice;
      });
    },
  },
});

export const { updatePrices } = marketSlice.actions;

export const marketSelectors = marketAdapter.getSelectors();

export default marketSlice.reducer;
