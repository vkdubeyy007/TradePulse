import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../store/store";
import {
  sortHoldingSymbols,
} from "./holdingsUtils";
import type {
  HoldingSortBy,
} from "./holdingsUtils";

export const selectHoldings = (state: RootState) =>
  state.trading.holdings;

export const selectOrders = (state: RootState) =>
  state.trading.orders;

export const selectMarketEntities = (state: RootState) =>
  state.market.entities;

export const selectHoldingSymbols = createSelector(
  [selectHoldings],
  (holdings) => Object.keys(holdings)
);

export const selectPortfolioSummary = createSelector(
  [selectHoldings, selectMarketEntities],
  (holdings, entities) => {
    let investedPaise = 0;
    let currentValuePaise = 0;

    Object.values(holdings).forEach((holding) => {
      const stock = entities[holding.symbol];

      const currentValue = stock
        ? stock.pricePaise * holding.quantity
        : holding.totalCostPaise;

      investedPaise += holding.totalCostPaise;
      currentValuePaise += currentValue;
    });

    const pnlPaise =
      currentValuePaise - investedPaise;

    const returnPercentage =
      investedPaise > 0
        ? (pnlPaise / investedPaise) * 100
        : 0;

    return {
      investedPaise,
      currentValuePaise,
      pnlPaise,
      returnPercentage,
    };
  }
);

export const selectSortedHoldingSymbols =
  createSelector(
    [
      selectHoldings,
      selectMarketEntities,

      (
        _state: RootState,
        sortBy: HoldingSortBy
      ) => sortBy,
    ],

    (holdings, entities, sortBy) =>
      sortHoldingSymbols(
        holdings,
        entities,
        sortBy
      )
  );