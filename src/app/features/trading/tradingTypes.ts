export type OrderSide = "BUY" | "SELL";

export interface Holding {
  symbol: string;
  quantity: number;
  totalCostPaise: number;
}

export interface OrderRequest {
  symbol: string;
  side: OrderSide;
  quantity: number;
}

export interface Order extends OrderRequest {
  id: string;
  pricePaise: number;
  totalPaise: number;
  executedAt: string;
  status: "EXECUTED";
}

export interface TradingState {
  balancePaise: number;
  holdings: Record<string, Holding>;
  orders: Order[];
}

export type OrderResult =
  | { success: true; order: Order }
  | { success: false; error: string };
