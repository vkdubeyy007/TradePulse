"use client";

import { memo, useState } from "react";
import {
    Alert,
    Button,
    Snackbar,
    Stack,
    Box,
} from "@mui/material";
import OrderDialog from "./OrderDialog";
import type { OrderSide } from "../tradingTypes";

interface TradeActionsProps {
    symbol: string;
    ticketSide?: OrderSide | null;
    onTicketSideChange?: (
        side: OrderSide | null
    ) => void;
}

function TradeActions({
    symbol,
    ticketSide,
    onTicketSideChange,
}: TradeActionsProps) {
    const [internalSide, setInternalSide] =
        useState<OrderSide | null>(null);

    const [message, setMessage] = useState("");

    const side =
        ticketSide === undefined
            ? internalSide
            : ticketSide;

    const setSide =
        onTicketSideChange ?? setInternalSide;

    return (
        <Box onClick={(event) => event.stopPropagation()}>
            <Stack
                direction="row"
                spacing={1}
                sx={{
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
        </Box>
    );
}

export default memo(TradeActions);