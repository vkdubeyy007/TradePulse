import { createAction } from "@reduxjs/toolkit";
import type {
  TradingState,
} from "../features/trading/tradingTypes";
import type {
  AlertsState,
} from "../features/alerts/alertsTypes";

export interface PersistedState {
  version: 1;

  trading: TradingState;

  watchlist: {
    symbols: string[];
  };

  alerts: AlertsState;
}

export const restorePersistedState =
  createAction<PersistedState>(
    "app/restorePersistedState"
  );
