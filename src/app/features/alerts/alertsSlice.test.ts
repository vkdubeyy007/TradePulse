
import { describe, it, expect } from "vitest";

import alertsReducer, {
  addAlert,
  removeAlert,
  triggerAlerts,
} from "./alertsSlice";

import type { PriceAlert } from "./alertsTypes";

const sampleAlert: PriceAlert = {
  id: "alert-1",
  symbol: "TCS",
  targetPricePaise: 350000,
  direction: "ABOVE",
  status: "ACTIVE",
  createdAt: "2026-12-27T00:00:00Z",
};

describe("Alerts Redux slice", () => {
  it("initializes with an empty alerts list", () => {
    const state = alertsReducer(undefined, {
      type: "test/init",
    });

    expect(state.items).toHaveLength(0);
  });

  it("adds a new alert", () => {
    const state = alertsReducer(
      undefined,
      addAlert(sampleAlert)
    );

    expect(state.items).toHaveLength(1);
    expect(state.items[0].symbol).toBe("TCS");
  });

  it("removes an alert", () => {
    const state = alertsReducer(
      { items: [sampleAlert] },
      removeAlert("alert-1")
    );

    expect(state.items).toHaveLength(0);
  });

  it("marks an alert as triggered", () => {
    const state = alertsReducer(
      { items: [sampleAlert] },
      triggerAlerts([
        {
          id: "alert-1",
          pricePaise: 351000,
          triggeredAt: "2026-12-27T00:01:00Z",
        },
      ])
    );

    expect(state.items[0].status).toBe("TRIGGERED");

    expect(
      state.items[0].triggeredPricePaise
    ).toBe(351000);
  });

  it("does not trigger the same alert twice", () => {
    const triggeredAlert: PriceAlert = {
      ...sampleAlert,
      status: "TRIGGERED",
      triggeredPricePaise: 351000,
      triggeredAt: "2026-12-27T00:01:00Z",
    };

    const state = alertsReducer(
      { items: [triggeredAlert] },
      triggerAlerts([
        {
          id: "alert-1",
          pricePaise: 355000,
          triggeredAt: "2026-12-27T00:02:00Z",
        },
      ])
    );

    expect(
      state.items[0].triggeredPricePaise
    ).toBe(351000);
  });
});
