export interface Stock {
  symbol: string;
  name: string;
  pricePaise: number;
  previousClosePaise: number;
  tickDirection?: "UP" | "DOWN";
  tickVersion?: number;
}

export interface PriceUpdate {
  symbol: string;
  pricePaise: number;
}
