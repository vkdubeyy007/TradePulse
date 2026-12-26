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
