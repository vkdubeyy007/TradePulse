
import type {
  Stock,
  PriceUpdate,
} from "../features/market/marketTypes";

export function generatePriceUpdates(
  stocks: Stock[]
): PriceUpdate[] {
  return stocks.map((stock) => {
    const movement = (Math.random() - 0.5) * 0.004;

    const nextPrice = Math.max(
      1,
      Math.round(stock.pricePaise * (1 + movement))
    );

    return {
      symbol: stock.symbol,
      pricePaise: nextPrice,
    };
  });
}
