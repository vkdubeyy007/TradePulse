export type HoldingSortBy =
  | "pnl"
  | "symbol"
  | "currentValue";

type SortableHoldings = Record<
  string,
  {
    quantity: number;
    totalCostPaise: number;
  } | undefined
>;

type MarketPrices = Record<
  string,
  {
    pricePaise: number;
  } | undefined
>;

export function sortHoldingSymbols(
  holdings: SortableHoldings,
  entities: MarketPrices,
  sortBy: HoldingSortBy
): string[] {
  const rows = Object.entries(holdings).flatMap(
    ([symbol, holding]) => {
      if (!holding) return [];

      const stock = entities[symbol];

      const currentValuePaise = stock
        ? stock.pricePaise * holding.quantity
        : holding.totalCostPaise;

      return [{
        symbol,
        currentValuePaise,
        pnlPaise:
          currentValuePaise - holding.totalCostPaise,
      }];
    }
  );

  rows.sort((a, b) => {
    switch (sortBy) {
      case "symbol":
        return a.symbol.localeCompare(b.symbol);

      case "currentValue":
        return (
          b.currentValuePaise - a.currentValuePaise ||
          a.symbol.localeCompare(b.symbol)
        );

      case "pnl":
      default:
        return (
          b.pnlPaise - a.pnlPaise ||
          a.symbol.localeCompare(b.symbol)
        );
    }
  });

  return rows.map((row) => row.symbol);
}