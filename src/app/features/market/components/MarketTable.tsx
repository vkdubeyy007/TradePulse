"use client";

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useAppSelector } from "../../../store/hooks";
import { marketSelectors } from "../marketSlice";
import StockRow from "./StockRow";

export default function MarketTable() {
  const symbols = useAppSelector((state) =>
    marketSelectors.selectIds(state.market)
  );

  return (
    <TableContainer
      component={Paper}
      variant="outlined"
    >
      <Table sx={{ minWidth: 550 }}>
        <TableHead>
          <TableRow>
            <TableCell>Stock</TableCell>
            <TableCell align="right">LTP</TableCell>
            <TableCell align="right">Change</TableCell>
            <TableCell align="right">Change %</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {symbols.map((symbol) => (
            <StockRow
              key={symbol}
              symbol={symbol}
            />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
