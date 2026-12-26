
"use client";

import {
    Chip,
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
import { formatCurrency } from "@/utils/currency";
import { selectOrders } from "../tradingSelectors";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "medium",
    timeZone: "Asia/Kolkata",
});

export default function OrdersTable() {
    const orders = useAppSelector(selectOrders);

    return (
        <TableContainer
            component={Paper}
            variant="outlined"
        >
            <Table
                size="small"
                sx={{ minWidth: 950 }}
            >
                <TableHead>
                    <TableRow>
                        <TableCell>Executed at (IST)</TableCell>
                        <TableCell>Stock</TableCell>
                        <TableCell>Side</TableCell>
                        <TableCell align="right">Quantity</TableCell>
                        <TableCell align="right">Price</TableCell>
                        <TableCell align="right">Total</TableCell>
                        <TableCell>Status</TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {orders.map((order) => (
                        <TableRow key={order.id} hover>
                            <TableCell>
                                {dateFormatter.format(
                                    new Date(order.executedAt)
                                )}
                            </TableCell>

                            <TableCell>
                                <Typography sx={{ fontWeight: 600 }}>
                                    {order.symbol}
                                </Typography>
                            </TableCell>

                            <TableCell>
                                <Chip
                                    label={order.side}
                                    size="small"
                                    variant="outlined"
                                    color={
                                        order.side === "BUY"
                                            ? "success"
                                            : "error"
                                    }
                                />
                            </TableCell>

                            <TableCell align="right">
                                {order.quantity}
                            </TableCell>

                            <TableCell align="right">
                                {formatCurrency(order.pricePaise)}
                            </TableCell>

                            <TableCell align="right">
                                {formatCurrency(order.totalPaise)}
                            </TableCell>

                            <TableCell>
                                <Chip
                                    label="Executed"
                                    color="success"
                                    size="small"
                                    variant="outlined"
                                />
                            </TableCell>
                        </TableRow>
                    ))}

                    {orders.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={7}>
                                <Typography
                                    align="center"
                                    color="text.secondary"
                                    sx={{ py: 5 }}
                                >
                                    No orders executed yet.
                                </Typography>
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
