import type {
  Stock,
  PriceUpdate,
} from "../features/market/marketTypes";

// Change to 60 for performance stress testing.
export const TICKS_PER_SECOND = 10;

export function generatePriceUpdates(
  stocks: Stock[]
): PriceUpdate[] {
  if (stocks.length === 0) {
    return [];
  }

  const randomIndex = Math.floor(
    Math.random() * stocks.length
  );

  const stock = stocks[randomIndex];

  const movement = (Math.random() - 0.5) * 0.004;

  const nextPrice = Math.max(
    1,
    Math.round(stock.pricePaise * (1 + movement))
  );

  return [
    {
      symbol: stock.symbol,
      pricePaise: nextPrice,
    },
  ];
}