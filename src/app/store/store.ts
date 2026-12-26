
import { configureStore } from "@reduxjs/toolkit";
import tradingReducer from "../features/trading/tradingSlice";
import marketReducer from  "../features/market/marketSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      trading: tradingReducer,
      market: marketReducer,
    },
  });
};

export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore["getState"]>;

export type AppDispatch = AppStore["dispatch"];
