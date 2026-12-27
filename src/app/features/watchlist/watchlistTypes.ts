export interface Watchlist {
    id: string;
    name: string;
    symbols: string[];
}

export interface WatchlistState {
    activeWatchlistId: string | null;
    lists: Watchlist[];
}

export function createInitialWatchlistState(): WatchlistState {
    return {
        activeWatchlistId: "default",
        lists: [
            {
                id: "default",
                name: "My Watchlist",
                symbols: [],
            },
        ],
    };
}