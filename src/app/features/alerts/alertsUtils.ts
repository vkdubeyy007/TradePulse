import type { AlertDirection } from "./alertsTypes";

export function hasPriceCrossed(
    previousPrice: number,
    currentPrice: number,
    targetPrice: number,
    direction: AlertDirection
): boolean {
    if (direction === "ABOVE") {
        return (
            previousPrice < targetPrice &&
            currentPrice >= targetPrice
        );
    }

    return (
        previousPrice > targetPrice &&
        currentPrice <= targetPrice
    );
}

export function getNewlyTriggeredAlerts<
    T extends {
        id: string;
        status: string;
    }
>(
    previous: readonly T[],
    current: readonly T[]
): T[] {
    const previouslyActiveIds = new Set(
        previous
            .filter((alert) => alert.status === "ACTIVE")
            .map((alert) => alert.id)
    );

    return current.filter(
        (alert) =>
            alert.status === "TRIGGERED" &&
            previouslyActiveIds.has(alert.id)
    );
}
