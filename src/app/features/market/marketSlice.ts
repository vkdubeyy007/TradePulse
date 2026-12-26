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
      marketAdapter.updateMany(
        state,
        action.payload.map((update) => ({
          id: update.symbol,
          changes: {
            pricePaise: update.pricePaise,
          },
        }))
      );
    },
  },
});

export const { updatePrices } = marketSlice.actions;

export const marketSelectors = marketAdapter.getSelectors();

export default marketSlice.reducer;
