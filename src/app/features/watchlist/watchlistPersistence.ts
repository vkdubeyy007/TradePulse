import {
    createInitialWatchlistState,
} from "./watchlistTypes";

import type {
    Watchlist,
    WatchlistState,
} from "./watchlistTypes";

function isRecord(
    value: unknown
): value is Record<string, unknown> {
    return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
    );
}

function isStringArray(
    value: unknown
): value is string[] {
    return (
        Array.isArray(value) &&
        value.every(
            (item) => typeof item === "string"
        )
    );
}

export function parseWatchlistState(
    value: unknown
): WatchlistState | null {
    if (!isRecord(value)) return null;

    // Migrate the original single watchlist.
    if (isStringArray(value.symbols)) {
        const state = createInitialWatchlistState();

        state.lists[0].symbols = [
            ...new Set(value.symbols),
        ];

        return state;
    }

    if (!Array.isArray(value.lists)) {
        return null;
    }

    const lists: Watchlist[] = [];
    const ids = new Set<string>();
    const names = new Set<string>();

    for (const item of value.lists) {
        if (
            !isRecord(item) ||
            typeof item.id !== "string" ||
            !item.id ||
            typeof item.name !== "string" ||
            !item.name.trim() ||
            !isStringArray(item.symbols)
        ) {
            return null;
        }

        const normalizedName =
            item.name.trim().toLowerCase();

        if (
            ids.has(item.id) ||
            names.has(normalizedName)
        ) {
            return null;
        }

        ids.add(item.id);
        names.add(normalizedName);

        lists.push({
            id: item.id,
            name: item.name.trim(),
            symbols: [...new Set(item.symbols)],
        });
    }

    const activeWatchlistId =
        typeof value.activeWatchlistId === "string" &&
            ids.has(value.activeWatchlistId)
            ? value.activeWatchlistId
            : lists[0]?.id ?? null;

    return {
        activeWatchlistId,
        lists,
    };
}