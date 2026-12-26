
import { configureStore } from "@reduxjs/toolkit";
import tradingReducer from "../features/trading/tradingSlice";
import marketReducer from "../features/market/marketSlice";
import watchlistReducer from "../features/watchlist/watchlistSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      trading: tradingReducer,
      market: marketReducer,
      watchlist: watchlistReducer,
    },
  });
};

export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore["getState"]>;

export type AppDispatch = AppStore["dispatch"];
