"use client";

import { useEffect, useRef, useState } from "react";
import {
    Alert,
    Box,
    Snackbar,
    Typography,
} from "@mui/material";
import { useAppStore } from "../app/store/hooks";
import {
    getNewlyTriggeredAlerts,
} from "../app/features/alerts/alertsUtils";
import { formatCurrency } from "@/utils/currency";

interface AlertNotification {
    id: string;
    message: string;
}

export default function AlertNotifier() {
    const store = useAppStore();

    const [notifications, setNotifications] =
        useState<AlertNotification[]>([]);

    const previousAlerts = useRef(
        store.getState().alerts.items
    );

    useEffect(() => {
        previousAlerts.current =
            store.getState().alerts.items;

        return store.subscribe(() => {
            const alerts =
                store.getState().alerts.items;

            const previous = previousAlerts.current;

            previousAlerts.current = alerts;

            if (previous === alerts) return;

            const newlyTriggered =
                getNewlyTriggeredAlerts(previous, alerts);

            if (newlyTriggered.length === 0) {
                return;
            }

            const newNotifications =
                newlyTriggered.map((alert) => ({
                    id: alert.id,
                    message:
                        `${alert.symbol} crossed ` +
                        `${alert.direction.toLowerCase()} ` +
                        `${formatCurrency(alert.targetPricePaise)}.`,
                }));

            setNotifications((current) => [
                ...current,
                ...newNotifications,
            ]);
        });
    }, [store]);

    function dismissNotifications() {
        const displayedIds = new Set(
            notifications.map((item) => item.id)
        );

        setNotifications((current) =>
            current.filter(
                (item) => !displayedIds.has(item.id)
            )
        );
    }

    return (
        <Snackbar
            key={
                notifications[notifications.length - 1]?.id
                ?? "empty"
            }
            open={notifications.length > 0}
            autoHideDuration={6000}
            onClose={(_, reason) => {
                if (reason !== "clickaway") {
                    dismissNotifications();
                }
            }}
            anchorOrigin={{
                vertical: "top",
                horizontal: "right",
            }}
        >
            <Alert
                severity="info"
                variant="filled"
                onClose={dismissNotifications}
                sx={{ maxWidth: 450 }}
            >
                <Typography sx={{ fontWeight: 600 }}>
                    Price alerts triggered
                </Typography>

                <Box
                    component="ul"
                    sx={{
                        pl: 2,
                        my: 1,
                        maxHeight: 240,
                        overflowY: "auto",
                    }}
                >
                    {notifications.map((notification) => (
                        <li key={notification.id}>
                            {notification.message}
                        </li>
                    ))}
                </Box>
            </Alert>
        </Snackbar>
    );
}