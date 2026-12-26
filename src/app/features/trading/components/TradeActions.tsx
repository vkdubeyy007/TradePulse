
"use client";

import { useState } from "react";
import {
    Alert,
    Button,
    Snackbar,
    Stack,
} from "@mui/material";
import OrderDialog from "./OrderDialog";
import type { OrderSide } from "../tradingTypes";

interface TradeActionsProps {
    symbol: string;
}

export default function TradeActions({
    symbol,
}: TradeActionsProps) {
    const [side, setSide] =
        useState<OrderSide | null>(null);

    const [message, setMessage] = useState("");

    return (
        <>
            <Stack
                direction="row"
                spacing={1}
                sx={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    flexWrap: "nowrap",
                }}
            >
                <Button
                    size="small"
                    variant="outlined"
                    color="success"
                    sx={{ minWidth: 65 }}
                    onClick={() => setSide("BUY")}
                >
                    Buy
                </Button>

                <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    sx={{ minWidth: 65 }}
                    onClick={() => setSide("SELL")}
                >
                    Sell
                </Button>
            </Stack>

            {side && (
                <OrderDialog
                    symbol={symbol}
                    side={side}
                    onClose={() => setSide(null)}
                    onSuccess={setMessage}
                />
            )}

            <Snackbar
                open={Boolean(message)}
                autoHideDuration={4000}
                onClose={() => setMessage("")}
            >
                <Alert
                    severity="success"
                    variant="filled"
                    onClose={() => setMessage("")}
                >
                    {message}
                </Alert>
            </Snackbar>
        </>
    );
}
