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
import { generatePriceUpdates } from "../../services/marketFeed";

export default function MarketFeed() {
  const dispatch = useAppDispatch();
  const store = useAppStore();

  useEffect(() => {
    const intervalId = setInterval(() => {
      const stocks = marketSelectors.selectAll(
        store.getState().market
      );

      const updates = generatePriceUpdates(stocks);

      dispatch(updatePrices(updates));
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [dispatch, store]);

  return null;
}
