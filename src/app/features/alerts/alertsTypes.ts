export type AlertDirection = "ABOVE" | "BELOW";

export interface PriceAlert {
  id: string;
  symbol: string;
  targetPricePaise: number;
  direction: AlertDirection;
  status: "ACTIVE" | "TRIGGERED";
  createdAt: string;
  triggeredAt?: string;
  triggeredPricePaise?: number;
}

export interface AlertsState {
  items: PriceAlert[];
}
