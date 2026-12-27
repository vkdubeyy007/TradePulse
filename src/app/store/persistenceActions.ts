import { createAction } from "@reduxjs/toolkit";

import type {
  TradingState,
} from "../features/trading/tradingTypes";

import type {
  AlertsState,
} from "../features/alerts/alertsTypes";

import type {
  WatchlistState,
} from "../features/watchlist/watchlistTypes";

export interface PersistedState {
  version: 2;
  trading: TradingState;
  watchlist: WatchlistState;
  alerts: AlertsState;
}

export const restorePersistedState =
  createAction<PersistedState>(
    "app/restorePersistedState"
  );