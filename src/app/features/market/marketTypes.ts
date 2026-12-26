export interface Stock {
  symbol: string;
  name: string;
  pricePaise: number;
  previousClosePaise: number;
}

export interface PriceUpdate {
  symbol: string;
  pricePaise: number;
}
