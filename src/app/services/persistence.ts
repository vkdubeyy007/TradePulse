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

import {
    replaceWatchlists,
} from "../features/watchlist/watchlistSlice";

import {
    parseWatchlistState,
} from "../features/watchlist/watchlistPersistence";

const STORAGE_KEY = "tradepulse:v1";

const WATCHLIST_STORAGE_KEY =
    "tradepulse:watchlists:v2";

type SavedCore = Partial<
    Omit<PersistedState, "version" | "watchlist">
> & {
    version?: number;
    watchlist?: unknown;
};

function readStorage(key: string): unknown {
    try {
        const raw = localStorage.getItem(key);

        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

function saveStorage(
    key: string,
    data: unknown
): void {
    try {
        localStorage.setItem(
            key,
            JSON.stringify(data)
        );
    } catch (error) {
        console.warn(
            "Unable to save TradePulse data.",
            error
        );
    }
}

export function initializePersistence(
    store: AppStore
): () => void {
    const saved = readStorage(
        STORAGE_KEY
    ) as SavedCore | null;

    const savedWatchlist = parseWatchlistState(
        readStorage(WATCHLIST_STORAGE_KEY)
    );

    // Support previously saved watchlist data.
    const legacyWatchlist = parseWatchlistState(
        saved?.watchlist
    );

    const watchlist =
        savedWatchlist ??
        legacyWatchlist ??
        store.getState().watchlist;

    store.dispatch(replaceWatchlists(watchlist));

    if (!savedWatchlist && legacyWatchlist) {
        saveStorage(
            WATCHLIST_STORAGE_KEY,
            watchlist
        );
    }

    if (
        saved &&
        (saved.version === 1 || saved.version === 2) &&
        saved.trading &&
        Number.isSafeInteger(
            saved.trading.balancePaise
        ) &&
        saved.trading.balancePaise >= 0 &&
        saved.trading.holdings &&
        typeof saved.trading.holdings === "object" &&
        !Array.isArray(saved.trading.holdings) &&
        Array.isArray(saved.trading.orders) &&
        saved.alerts &&
        Array.isArray(saved.alerts.items)
    ) {
        store.dispatch(
            restorePersistedState({
                version: 2,
                trading: saved.trading,
                watchlist,
                alerts: saved.alerts,
            })
        );
    }

    let previousState = store.getState();

    let isApplyingRemoteWatchlist = false;

    function handleStorage(event: StorageEvent) {
        if (
            event.storageArea !== localStorage ||
            event.key !== WATCHLIST_STORAGE_KEY ||
            !event.newValue
        ) {
            return;
        }

        try {
            const incoming = parseWatchlistState(
                JSON.parse(event.newValue)
            );

            if (!incoming) return;

            isApplyingRemoteWatchlist = true;

            store.dispatch(
                replaceWatchlists(incoming)
            );
        } catch (error) {
            console.warn(
                "Unable to synchronize watchlists.",
                error
            );
        } finally {
            isApplyingRemoteWatchlist = false;
        }
    }

    window.addEventListener(
        "storage",
        handleStorage
    );

    const unsubscribe = store.subscribe(() => {
        const currentState = store.getState();
        const oldState = previousState;

        previousState = currentState;

        // Watchlists have an independent storage key.
        if (
            oldState.watchlist !== currentState.watchlist &&
            !isApplyingRemoteWatchlist
        ) {
            saveStorage(
                WATCHLIST_STORAGE_KEY,
                currentState.watchlist
            );
        }

        // Persist trading and alerts independently.
        if (
            oldState.trading !== currentState.trading ||
            oldState.alerts !== currentState.alerts
        ) {
            saveStorage(STORAGE_KEY, {
                version: 2,
                trading: currentState.trading,
                alerts: currentState.alerts,
            });
        }

        // Ignore actions that did not update prices.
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
            store.dispatch(
                triggerAlerts(crossedAlerts)
            );
        }
    });

    return () => {
        unsubscribe();

        window.removeEventListener(
            "storage",
            handleStorage
        );
    };
}