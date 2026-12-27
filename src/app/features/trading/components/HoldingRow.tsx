"use client";

import { memo, useCallback } from "react";
import {
    TableCell,
    TableRow,
    Typography,
    Button,
} from "@mui/material";
import { useAppSelector } from "../../../store/hooks";
import { formatCurrency } from "@/utils/currency";
import { marketSelectors } from "../../../features/market/marketSlice";
import TradeActions from "./TradeActions";
import { OrderSide } from "../tradingTypes";

interface HoldingRowProps {
    symbol: string;
    onOpenTicket: (
        symbol: string,
        side: OrderSide
    ) => void;
}

function HoldingRow({
    symbol,
    onOpenTicket,
}: HoldingRowProps) {
    const holding = useAppSelector(
        (state) => state.trading.holdings[symbol]
    );

    const stock = useAppSelector((state) =>
        marketSelectors.selectById(state.market, symbol)
    );

    const handleTicketSideChange = useCallback(
        (side: OrderSide | null) => {
            if (side) {
                onOpenTicket(symbol, side);
            }
        },
        [symbol, onOpenTicket]
    );

    if (!holding) {
        return null;
    }

    const averageCostPaise =
        holding.totalCostPaise / holding.quantity;

    const currentValuePaise = stock
        ? stock.pricePaise * holding.quantity
        : holding.totalCostPaise;

    const pnlPaise =
        currentValuePaise - holding.totalCostPaise;

    const returnPercentage =
        holding.totalCostPaise > 0
            ? (pnlPaise / holding.totalCostPaise) * 100
            : 0;

    const pnlColor =
        pnlPaise > 0
            ? "success.main"
            : pnlPaise < 0
                ? "error.main"
                : "text.secondary";

    return (
        <TableRow
            hover
            onClick={() => onOpenTicket(symbol, "SELL")}
            sx={{ cursor: "pointer" }}
        >
            <TableCell>
                <Button
                    color="inherit"
                    aria-label={`Open trade ticket for ${symbol}`}
                    onClick={(event) => {
                        event.stopPropagation();

                        onOpenTicket(symbol, "SELL");
                    }}
                    sx={{
                        fontWeight: 600,
                        p: 0,
                        minWidth: 0,
                        textTransform: "none",
                    }}
                >
                    {symbol}
                </Button>
            </TableCell>

            <TableCell align="right">
                {holding.quantity}
            </TableCell>

            <TableCell align="right">
                {formatCurrency(averageCostPaise)}
            </TableCell>

            <TableCell align="right">
                {stock
                    ? formatCurrency(stock.pricePaise)
                    : "—"}
            </TableCell>

            <TableCell align="right">
                {formatCurrency(holding.totalCostPaise)}
            </TableCell>

            <TableCell align="right">
                {formatCurrency(currentValuePaise)}
            </TableCell>

            <TableCell align="right">
                <Typography
                    sx={{
                        color: pnlColor,
                        fontWeight: 600,
                    }}
                >
                    {pnlPaise > 0 ? "+" : ""}
                    {formatCurrency(pnlPaise)}
                </Typography>

                <Typography
                    variant="caption"
                    sx={{ color: pnlColor }}
                >
                    {returnPercentage > 0 ? "+" : ""}
                    {returnPercentage.toFixed(2)}%
                </Typography>
            </TableCell>

            <TableCell
                align="right"
                onClick={(event) => event.stopPropagation()}
            >
                <TradeActions
                    symbol={symbol}
                    ticketSide={null}
                    onTicketSideChange={handleTicketSideChange}
                />
            </TableCell>
        </TableRow>
    );
}

export default memo(HoldingRow);
