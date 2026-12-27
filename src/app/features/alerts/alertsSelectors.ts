import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../store/store";

export const selectAlerts = (state: RootState) =>
    state.alerts.items;

export const selectUnreadAlertCount = createSelector(
    [selectAlerts],
    (alerts) =>
        alerts.filter(
            (alert) =>
                alert.status === "TRIGGERED" &&
                alert.isRead !== true
        ).length
);