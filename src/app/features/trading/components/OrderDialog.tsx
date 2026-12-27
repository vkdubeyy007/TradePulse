
"use client";

import { useRef, useState } from "react";
import {
    Alert,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Stack,
    TextField,
    Typography,
    ToggleButton,
    ToggleButtonGroup,
} from "@mui/material";
import {
    useAppDispatch,
    useAppSelector,
} from "../../../store/hooks";
import { marketSelectors } from
    "../../../features/market/marketSlice";
import { formatCurrency } from "@/utils/currency";
import { placeOrder } from "../tradingThunks";
import type { OrderSide } from "../tradingTypes";

interface OrderDialogProps {
    symbol: string;
    side: OrderSide;
    onClose: () => void;
    onSuccess: (message: string) => void;
}

export default function OrderDialog({
    symbol,
    side: initialSide,
    onClose,
    onSuccess,
}: OrderDialogProps) {
    const dispatch = useAppDispatch();

    const [side, setSide] =
        useState<OrderSide>(initialSide);

    const isSubmittingRef = useRef(false);

    const [quantity, setQuantity] = useState("1");
    const [error, setError] = useState("");

    const stock = useAppSelector((state) =>
        marketSelectors.selectById(state.market, symbol)
    );

    const balancePaise = useAppSelector(
        (state) => state.trading.balancePaise
    );

    const availableQuantity = useAppSelector(
        (state) =>
            state.trading.holdings[symbol]?.quantity ?? 0
    );

    const parsedQuantity = Number(quantity);

    const validQuantity =
        /^\d+$/.test(quantity) &&
        Number.isSafeInteger(parsedQuantity) &&
        parsedQuantity > 0;

    const totalPaise =
        (stock?.pricePaise ?? 0) * parsedQuantity;

    const validTotal =
        validQuantity && Number.isSafeInteger(totalPaise);

    function handleSubmit() {
        if (isSubmittingRef.current) {
            return;
        }

        if (!stock || !validQuantity || !validTotal) {
            setError("Enter a valid positive quantity.");
            return;
        }

        isSubmittingRef.current = true;

        try {
            const result = dispatch(
                placeOrder({
                    symbol,
                    side,
                    quantity: parsedQuantity,
                })
            );

            if (!result.success) {
                setError(result.error);

                isSubmittingRef.current = false;
                return;
            }

            onSuccess(
                `${side} order executed: ${result.order.quantity} ` +
                `${symbol} at ${formatCurrency(result.order.pricePaise)}`
            );

            onClose();
        } catch {
            setError("Unable to complete the order.");

            isSubmittingRef.current = false;
        }
    }

    return (
        <Dialog
            open
            onClose={onClose}
            fullWidth
            maxWidth="xs"
        >
            <DialogTitle>
                {side === "BUY" ? "Buy" : "Sell"} {symbol}
            </DialogTitle>

            <DialogContent>
                <Stack spacing={2} sx={{ pt: 1 }}>
                    <ToggleButtonGroup
                        value={side}
                        exclusive
                        fullWidth
                        size="small"
                        aria-label="Order side"
                        onChange={(_, value: OrderSide | null) => {
                            if (value) {
                                setSide(value);
                                setError("");
                            }
                        }}
                    >
                        <ToggleButton
                            value="BUY"
                            color="success"
                            aria-label="Buy shares"
                        >
                            BUY
                        </ToggleButton>

                        <ToggleButton
                            value="SELL"
                            color="error"
                            aria-label="Sell shares"
                        >
                            SELL
                        </ToggleButton>
                    </ToggleButtonGroup>
                    <Typography color="text.secondary">
                        Current market price
                    </Typography>

                    <Typography variant="h5">
                        {formatCurrency(stock?.pricePaise ?? 0)}
                    </Typography>

                    <TextField
                        label="Quantity"
                        type="text"
                        value={quantity}
                        onChange={(event) => {
                            setQuantity(event.target.value);
                            setError("");
                        }}
                        error={!validQuantity}
                        helperText={
                            !validQuantity
                                ? "Enter a positive whole number."
                                : "Number of shares"
                        }
                        slotProps={{
                            htmlInput: {
                                inputMode: "numeric",
                            },
                        }}
                        fullWidth
                    />

                    <Typography sx={{ fontWeight: 600 }}>
                        Estimated total:{" "}
                        {validTotal
                            ? formatCurrency(totalPaise)
                            : "—"}
                    </Typography>

                    {side === "BUY" ? (
                        <Typography color="text.secondary">
                            Available balance:{" "}
                            {formatCurrency(balancePaise)}
                        </Typography>
                    ) : (
                        <Typography color="text.secondary">
                            Available shares: {availableQuantity}
                        </Typography>
                    )}

                    <Alert severity="info">
                        This simulated order executes at the
                        latest available market price.
                    </Alert>

                    {error && (
                        <Alert severity="error">{error}</Alert>
                    )}
                </Stack>
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    color={side === "BUY" ? "success" : "error"}
                    disabled={!stock || !validTotal}
                    onClick={handleSubmit}
                >
                    Confirm {side}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
