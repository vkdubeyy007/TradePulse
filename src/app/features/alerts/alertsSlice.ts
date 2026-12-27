import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type {
  AlertsState,
  PriceAlert,
} from "./alertsTypes";
import { restorePersistedState } from "../../store/persistenceActions";

interface TriggerAlertPayload {
  id: string;
  pricePaise: number;
  triggeredAt: string;
}

const initialState: AlertsState = {
  items: [],
};

const alertsSlice = createSlice({
  name: "alerts",
  initialState,

  reducers: {
    addAlert(state, action: PayloadAction<PriceAlert>) {
      state.items.unshift(action.payload);
    },

    removeAlert(state, action: PayloadAction<string>) {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    triggerAlerts(
      state,
      action: PayloadAction<TriggerAlertPayload[]>
    ) {
      action.payload.forEach((payload) => {
        const alert = state.items.find(
          (item) => item.id === payload.id
        );

        if (alert && alert.status === "ACTIVE") {
          alert.status = "TRIGGERED";
          alert.triggeredAt = payload.triggeredAt;
          alert.triggeredPricePaise = payload.pricePaise;
          alert.isRead = false;
        }
      });
    },

    markAllAlertsAsRead(state) {
      state.items.forEach((alert) => {
        if (alert.status === "TRIGGERED") {
          alert.isRead = true;
        }
      });
    },
  },
  extraReducers: (builder) => {
    builder.addCase(
      restorePersistedState,
      (_state, action) => {
        return action.payload.alerts;
      }
    );
  },
});

export const {
  addAlert,
  removeAlert,
  triggerAlerts,
  markAllAlertsAsRead,
} = alertsSlice.actions;

export default alertsSlice.reducer;
