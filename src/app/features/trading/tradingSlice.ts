import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type {
  Order,
  TradingState,
} from "./tradingTypes";
import { validateOrder } from "./tradingUtils";
import { restorePersistedState } from "../../store/persistenceActions";

const initialState: TradingState = {
  balancePaise: 100_000_000,
  holdings: {},
  orders: [],
};

const tradingSlice = createSlice({
  name: "trading",
  initialState,

  reducers: {
    executeOrder(
      state,
      action: PayloadAction<Order>
    ) {
      const order = action.payload;

      const {
        symbol,
        side,
        quantity,
        pricePaise,
        totalPaise,
      } = order;

      // Prevent duplicate order execution.
      if (state.orders.some((item) => item.id === order.id)) {
        return;
      }

      // Validate before modifying state.
      const error = validateOrder(
        state,
        order,
        pricePaise
      );

      if (
        error ||
        totalPaise !== pricePaise * quantity
      ) {
        return;
      }

      if (side === "BUY") {
        state.balancePaise -= totalPaise;

        const existingHolding =
          state.holdings[symbol];

        if (existingHolding) {
          existingHolding.quantity += quantity;
          existingHolding.totalCostPaise += totalPaise;
        } else {
          state.holdings[symbol] = {
            symbol,
            quantity,
            totalCostPaise: totalPaise,
          };
        }
      }

      if (side === "SELL") {
        const holding = state.holdings[symbol];

        if (!holding) {
          return;
        }

        state.balancePaise += totalPaise;

        if (quantity === holding.quantity) {
          delete state.holdings[symbol];
        } else {
          const soldCostPaise = Math.round(
            (holding.totalCostPaise / holding.quantity)
            * quantity
          );

          holding.quantity -= quantity;
          holding.totalCostPaise -= soldCostPaise;
        }
      }

      state.orders.unshift(order);
    },

    resetWallet() {
      return {
        balancePaise: 100_000_000,
        holdings: {},
        orders: [],
      };
    },
  },
  extraReducers: (builder) => {
    builder.addCase(
      restorePersistedState,
      (_state, action) => {
        return action.payload.trading;
      }
    );
  },
});

export const {
  executeOrder,
  resetWallet,
} = tradingSlice.actions;

export default tradingSlice.reducer;
