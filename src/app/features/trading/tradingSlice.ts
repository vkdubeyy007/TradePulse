
import { createSlice } from "@reduxjs/toolkit";

interface TradingState {
  balancePaise: number;
}

const initialState: TradingState = {
  balancePaise: 100_000_000,
};

const tradingSlice = createSlice({
  name: "trading",

  initialState,

  reducers: {
    resetWallet: (state) => {
      state.balancePaise = initialState.balancePaise;
    },
  },
});

export const { resetWallet } = tradingSlice.actions;

export default tradingSlice.reducer;
