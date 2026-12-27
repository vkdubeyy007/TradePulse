"use client";

import { useEffect, useState } from "react";
import {
    Alert,
    Box,
    Button,
    Chip,
    MenuItem,
    Paper,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import {
    useAppDispatch,
    useAppSelector,
} from "../../../store/hooks";
import { formatCurrency } from "@/utils/currency";
import {
    addAlert,
    removeAlert,
    markAllAlertsAsRead,
} from "../alertsSlice";

import type { AlertDirection } from "../alertsTypes";

export default function AlertsPanel() {
    const dispatch = useAppDispatch();

    const symbols = useAppSelector(
        (state) => state.market.ids
    );

    const alerts = useAppSelector(
        (state) => state.alerts.items
    );

    const [symbol, setSymbol] = useState("");
    const [target, setTarget] = useState("");
    const [direction, setDirection] =
        useState<AlertDirection>("ABOVE");

    const [error, setError] = useState("");

    const stock = useAppSelector(
        (state) => state.market.entities[symbol]
    );

    function handleCreate() {
        const targetPricePaise =
            Math.round(Number(target) * 100);

        if (!stock) {
            setError("Select a stock.");
            return;
        }

        if (
            !/^\d+(\.\d{1,2})?$/.test(target) ||
            !Number.isSafeInteger(targetPricePaise) ||
            targetPricePaise <= 0
        ) {
            setError("Enter a valid positive target price.");
            return;
        }

        if (
            direction === "ABOVE" &&
            targetPricePaise <= stock.pricePaise
        ) {
            setError("Target must be above the current price.");
            return;
        }

        if (
            direction === "BELOW" &&
            targetPricePaise >= stock.pricePaise
        ) {
            setError("Target must be below the current price.");
            return;
        }

        dispatch(
            addAlert({
                id: crypto.randomUUID(),
                symbol,
                targetPricePaise,
                direction,
                status: "ACTIVE",
                createdAt: new Date().toISOString(),
            })
        );

        setTarget("");
        setError("");
    }

    const hasUnreadAlerts = alerts.some(
        (alert) =>
            alert.status === "TRIGGERED" &&
            alert.isRead !== true
    );

    useEffect(() => {
        if (hasUnreadAlerts) {
            dispatch(markAllAlertsAsRead());
        }
    }, [dispatch, hasUnreadAlerts]);

    return (
        <Stack spacing={3}>
            <Paper variant="outlined" sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ mb: 2 }}>
                    Create price alert
                </Typography>

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            md: "repeat(3, 1fr)",
                        },
                        gap: 2,
                    }}
                >
                    <TextField
                        select
                        label="Stock"
                        value={symbol}
                        onChange={(event) => {
                            setSymbol(event.target.value);
                            setError("");
                        }}
                    >
                        {symbols.map((item) => (
                            <MenuItem key={item} value={item}>
                                {item}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        select
                        label="Condition"
                        value={direction}
                        onChange={(event) => {
                            setDirection(
                                event.target.value as AlertDirection
                            );
                            setError("");
                        }}
                    >
                        <MenuItem value="ABOVE">
                            Crosses above
                        </MenuItem>

                        <MenuItem value="BELOW">
                            Crosses below
                        </MenuItem>
                    </TextField>

                    <TextField
                        label="Target price (₹)"
                        value={target}
                        onChange={(event) => {
                            setTarget(event.target.value);
                            setError("");
                        }}
                    />
                </Box>

                {stock && (
                    <Typography
                        color="text.secondary"
                        sx={{ mt: 2 }}
                    >
                        Current price:{" "}
                        {formatCurrency(stock.pricePaise)}
                    </Typography>
                )}

                {error && (
                    <Alert severity="error" sx={{ mt: 2 }}>
                        {error}
                    </Alert>
                )}

                <Button
                    variant="contained"
                    onClick={handleCreate}
                    sx={{ mt: 2 }}
                >
                    Create alert
                </Button>
            </Paper>

            <Typography variant="h6">
                My Alerts ({alerts.length})
            </Typography>

            {alerts.length === 0 && (
                <Paper
                    variant="outlined"
                    sx={{ p: 5, textAlign: "center" }}
                >
                    <Typography color="text.secondary">
                        No price alerts created yet.
                    </Typography>
                </Paper>
            )}

            {alerts.map((alert) => (
                <Paper
                    key={alert.id}
                    variant="outlined"
                    sx={{ p: 2.5 }}
                >
                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={2}
                        sx={{
                            alignItems: {
                                xs: "flex-start",
                                sm: "center",
                            },
                            justifyContent: "space-between",
                        }}
                    >
                        <Box>
                            <Typography sx={{ fontWeight: 600 }}>
                                {alert.symbol}
                            </Typography>

                            <Typography color="text.secondary">
                                Crosses {alert.direction.toLowerCase()}{" "}
                                {formatCurrency(alert.targetPricePaise)}
                            </Typography>

                            {alert.triggeredPricePaise !== undefined && (
                                <Typography
                                    variant="body2"
                                    sx={{ color: "success.main" }}
                                >
                                    Triggered at{" "}
                                    {formatCurrency(
                                        alert.triggeredPricePaise
                                    )}
                                </Typography>
                            )}
                        </Box>

                        <Chip
                            label={alert.status}
                            color={
                                alert.status === "TRIGGERED"
                                    ? "success"
                                    : "primary"
                            }
                            variant="outlined"
                            size="small"
                        />

                        <Button
                            color="error"
                            size="small"
                            onClick={() =>
                                dispatch(removeAlert(alert.id))
                            }
                        >
                            Delete
                        </Button>
                    </Stack>
                </Paper>
            ))}
        </Stack>
    );
}
