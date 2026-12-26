import type { AppStore } from "../store/store";
import {
    restorePersistedState,
} from "../store/persistenceActions";
import type {
    PersistedState,
} from "../store/persistenceActions";
import {
    triggerAlerts,
} from "../features/alerts/alertsSlice";
import {
    hasPriceCrossed,
} from "../features/alerts/alertsUtils";

const STORAGE_KEY = "tradepulse:v1";

export function initializePersistence(
    store: AppStore
): () => void {
    // Restore saved data before subscribing.
    try {
        const raw = localStorage.getItem(STORAGE_KEY);

        if (raw) {
            const saved = JSON.parse(raw) as PersistedState;

            if (
                saved?.version === 1 &&
                Number.isSafeInteger(
                    saved.trading?.balancePaise
                ) &&
                saved.trading.balancePaise >= 0 &&
                saved.trading.holdings &&
                typeof saved.trading.holdings === "object" &&
                !Array.isArray(saved.trading.holdings) &&
                Array.isArray(saved.trading.orders) &&
                Array.isArray(saved.watchlist?.symbols) &&
                saved.watchlist.symbols.every(
                    (symbol) => typeof symbol === "string"
                ) &&
                Array.isArray(saved.alerts?.items)
            ) {
                store.dispatch(restorePersistedState(saved));
            }
        }
    } catch (error) {
        console.warn(
            "Unable to restore TradePulse data.",
            error
        );
    }

    let previousState = store.getState();

    const unsubscribe = store.subscribe(() => {
        const currentState = store.getState();

        const oldState = previousState;

        // Update the snapshot before any nested dispatch.
        previousState = currentState;

        // Persist only when user-related state changes.
        if (
            oldState.trading !== currentState.trading ||
            oldState.watchlist !== currentState.watchlist ||
            oldState.alerts !== currentState.alerts
        ) {
            const data: PersistedState = {
                version: 1,
                trading: currentState.trading,
                watchlist: currentState.watchlist,
                alerts: currentState.alerts,
            };

            try {
                localStorage.setItem(
                    STORAGE_KEY,
                    JSON.stringify(data)
                );
            } catch (error) {
                console.warn(
                    "Unable to save TradePulse data.",
                    error
                );
            }
        }

        // Ignore actions that did not change market data.
        if (
            oldState.market.entities ===
            currentState.market.entities
        ) {
            return;
        }

        const crossedAlerts = currentState.alerts.items
            .filter((alert) => {
                if (alert.status !== "ACTIVE") {
                    return false;
                }

                const previousStock =
                    oldState.market.entities[alert.symbol];

                const currentStock =
                    currentState.market.entities[alert.symbol];

                if (!previousStock || !currentStock) {
                    return false;
                }

                return hasPriceCrossed(
                    previousStock.pricePaise,
                    currentStock.pricePaise,
                    alert.targetPricePaise,
                    alert.direction
                );
            })
            .map((alert) => ({
                id: alert.id,
                pricePaise:
                    currentState.market.entities[alert.symbol]!
                        .pricePaise,
                triggeredAt: new Date().toISOString(),
            }));

        if (crossedAlerts.length > 0) {
            store.dispatch(triggerAlerts(crossedAlerts));
        }
    });

    return unsubscribe;
}
