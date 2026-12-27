"use client";

import { useEffect, useRef, useState } from "react";
import { Alert, Snackbar } from "@mui/material";
import { useAppStore } from "../app/store/hooks";
import { formatCurrency } from "@/utils/currency";

export default function AlertNotifier() {
    const store = useAppStore();

    const [message, setMessage] = useState("");
    const [open, setOpen] = useState(false);

    const previousAlerts = useRef(
        store.getState().alerts.items
    );

    useEffect(() => {
        previousAlerts.current =
            store.getState().alerts.items;

        return store.subscribe(() => {
            const alerts = store.getState().alerts.items;

            const previous = previousAlerts.current;

            previousAlerts.current = alerts;

            if (previous === alerts) {
                return;
            }

            const newlyTriggered = alerts.filter(
                (alert) =>
                    alert.status === "TRIGGERED" &&
                    previous.some(
                        (item) =>
                            item.id === alert.id &&
                            item.status === "ACTIVE"
                    )
            );

            if (newlyTriggered.length === 0) {
                return;
            }

            const latest = newlyTriggered[0];

            const notification =
                newlyTriggered.length > 1
                    ? `${newlyTriggered.length} price alerts triggered.`
                    : `${latest.symbol} crossed ${latest.direction.toLowerCase()} ${formatCurrency(latest.targetPricePaise)}.`;

            setMessage(notification);
            setOpen(true);
        });
    }, [store]);

    return (
        <Snackbar
            open={open}
            autoHideDuration={6000}
            onClose={() => setOpen(false)}
            anchorOrigin={{
                vertical: "top",
                horizontal: "right",
            }}
        >
            <Alert
                severity="info"
                variant="filled"
                onClose={() => setOpen(false)}
            >
                {message}
            </Alert>
        </Snackbar>
    );
}