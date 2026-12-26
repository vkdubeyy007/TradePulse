
import { configureStore } from "@reduxjs/toolkit";
import tradingReducer from "../features/trading/tradingSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      trading: tradingReducer,
    },
  });
};

export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore["getState"]>;

export type AppDispatch = AppStore["dispatch"];
