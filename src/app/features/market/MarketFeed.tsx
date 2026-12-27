"use client";

import { useEffect } from "react";
import {
  useAppDispatch,
  useAppStore,
} from "../../store/hooks";
import {
  marketSelectors,
  updatePrices,
} from "./marketSlice";
import { generatePriceUpdates, TICKS_PER_SECOND } from "../../services/marketFeed";

export default function MarketFeed() {
  const dispatch = useAppDispatch();
  const store = useAppStore();

  useEffect(() => {
    const intervalId = setInterval(() => {
      const stocks = marketSelectors.selectAll(
        store.getState().market
      );

      const updates = generatePriceUpdates(stocks);

      if (updates.length > 0) {
        dispatch(updatePrices(updates));
      }
    }, 1000 / TICKS_PER_SECOND);

    return () => {
      clearInterval(intervalId);
    };
  }, [dispatch, store]);

  return null;
}
