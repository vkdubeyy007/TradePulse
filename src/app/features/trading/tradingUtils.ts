import type {
  OrderRequest,
  TradingState,
} from "./tradingTypes";

export function validateOrder(
  state: TradingState,
  request: OrderRequest,
  pricePaise: number
): string | null {
  const { symbol, side, quantity } = request;

  if (side !== "BUY" && side !== "SELL") {
    return "Invalid order side.";
  }

  if (!Number.isSafeInteger(quantity) || quantity <= 0) {
    return "Quantity must be a positive whole number.";
  }

  if (!Number.isSafeInteger(pricePaise) || pricePaise <= 0) {
    return "Invalid stock price.";
  }

  const totalPaise = pricePaise * quantity;

  if (!Number.isSafeInteger(totalPaise)) {
    return "Order amount exceeds the supported limit.";
  }

  if (side === "BUY") {
    if (totalPaise > state.balancePaise) {
      return "Insufficient wallet balance.";
    }

    const holding = state.holdings[symbol];

    if (
      !Number.isSafeInteger((holding?.quantity ?? 0) + quantity) ||
      !Number.isSafeInteger((holding?.totalCostPaise ?? 0) + totalPaise)
    ) {
      return "Holding exceeds the supported limit.";
    }
  }

  if (side === "SELL") {
    const availableQuantity =
      state.holdings[symbol]?.quantity ?? 0;

    if (quantity > availableQuantity) {
      return "Insufficient shares to sell.";
    }

    if (!Number.isSafeInteger(state.balancePaise + totalPaise)) {
      return "Wallet exceeds the supported limit.";
    }
  }

  return null;
}
