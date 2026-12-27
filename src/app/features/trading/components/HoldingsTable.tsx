"use client";

import { useCallback, useState } from "react";
import { shallowEqual } from "react-redux";

import {
    Alert,
    Box,
    MenuItem,
    Paper,
    Snackbar,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
    Button,
} from "@mui/material";
import { useAppSelector } from "../../../store/hooks";
import {
    selectSortedHoldingSymbols,
} from "../tradingSelectors";
import type {
    HoldingSortBy,
} from "../holdingsUtils";
import type {
    OrderSide,
} from "../tradingTypes";
import HoldingRow from "./HoldingRow";
import OrderDialog from "./OrderDialog";
import Link from "next/link";

export default function HoldingsTable() {
    const [sortBy, setSortBy] =
        useState<HoldingSortBy>("pnl");

    const [ticket, setTicket] = useState<{
        symbol: string;
        side: OrderSide;
    } | null>(null);

    const [message, setMessage] = useState("");

    const symbols = useAppSelector(
        (state) =>
            selectSortedHoldingSymbols(state, sortBy),
        shallowEqual
    );

    const openTicket = useCallback(
        (symbol: string, side: OrderSide) => {
            setTicket({ symbol, side });
        },
        []
    );

    return (
        <Box>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    mb: 2,
                }}
            >
                <TextField
                    select
                    label="Sort by"
                    size="small"
                    value={sortBy}
                    onChange={(event) =>
                        setSortBy(
                            event.target.value as HoldingSortBy
                        )
                    }
                    sx={{ minWidth: 220 }}
                >
                    <MenuItem value="pnl">
                        P&L: High to low
                    </MenuItem>

                    <MenuItem value="symbol">
                        Symbol: A–Z
                    </MenuItem>

                    <MenuItem value="currentValue">
                        Current value: High to low
                    </MenuItem>
                </TextField>
            </Box>

            <TableContainer
                component={Paper}
                variant="outlined"
            >
                <Table
                    size="small"
                    sx={{ minWidth: 1100 }}
                >
                    <TableHead>
                        <TableRow>
                            <TableCell>Stock</TableCell>

                            <TableCell align="right">
                                Qty
                            </TableCell>

                            <TableCell align="right">
                                Avg. cost
                            </TableCell>

                            <TableCell align="right">
                                LTP
                            </TableCell>

                            <TableCell align="right">
                                Invested
                            </TableCell>

                            <TableCell align="right">
                                Current value
                            </TableCell>

                            <TableCell align="right">
                                P&L
                            </TableCell>

                            <TableCell
                                align="right"
                                sx={{ width: 180 }}
                            >
                                Actions
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {symbols.map((symbol) => (
                            <HoldingRow
                                key={symbol}
                                symbol={symbol}
                                onOpenTicket={openTicket}
                            />
                        ))}

                        {symbols.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={8}>
                                    <Typography
                                        align="center"
                                        color="text.secondary"
                                        sx={{ py: 5 }}
                                    >
                                        No holdings yet. Buy stocks from
                                        the market to build your portfolio.
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            {ticket && (
                <OrderDialog
                    symbol={ticket.symbol}
                    side={ticket.side}
                    onClose={() => setTicket(null)}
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
                    action={
                        <Button
                            component={Link}
                            href="/orders"
                            color="inherit"
                            size="small"
                            onClick={() => setMessage("")}
                        >
                            View Orders
                        </Button>
                    }
                >
                    {message}
                </Alert>
            </Snackbar>
        </Box>
    );
}