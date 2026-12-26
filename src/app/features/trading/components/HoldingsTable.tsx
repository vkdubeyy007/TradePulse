
"use client";

import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
} from "@mui/material";
import { useAppSelector } from "../../../store/hooks";
import { selectHoldingSymbols } from "../tradingSelectors";
import HoldingRow from "./HoldingRow";

export default function HoldingsTable() {
    const symbols = useAppSelector(selectHoldingSymbols);

    return (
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
                        <TableCell align="right">Qty</TableCell>
                        <TableCell align="right">Avg. cost</TableCell>
                        <TableCell align="right">LTP</TableCell>
                        <TableCell align="right">Invested</TableCell>
                        <TableCell align="right">Current value</TableCell>
                        <TableCell align="right">P&L</TableCell>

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
    );
}
