"use client";

import { memo } from "react";
import {
  TableRow,
  TableCell,
  Typography,
} from "@mui/material";
import { useAppSelector } from "../../../store/hooks";
import { formatCurrency } from "@/utils/currency";
import { marketSelectors } from "../marketSlice";
import WatchlistButton from "../../watchlist/components/WatchlistButton"
import TradeActions from "../../trading/components/TradeActions";
interface StockRowProps {
  symbol: string;
}

function StockRow({ symbol }: StockRowProps) {
  const stock = useAppSelector((state) =>
    marketSelectors.selectById(state.market, symbol)
  );

  if (!stock) {
    return null;
  }

  const changePaise =
    stock.pricePaise - stock.previousClosePaise;

  const changePercentage =
    stock.previousClosePaise > 0
      ? (changePaise / stock.previousClosePaise) * 100
      : 0;

  const changeColor =
    changePaise > 0
      ? "success.main"
      : changePaise < 0
        ? "error.main"
        : "text.secondary";

  return (
    <TableRow hover>

      <TableCell>
        <WatchlistButton symbol={stock.symbol} />
      </TableCell>

      <TableCell>
        <Typography sx={{ fontWeight: 600 }}>
          {stock.symbol}
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
        >
          {stock.name}
        </Typography>
      </TableCell>

      <TableCell align="right">
        {formatCurrency(stock.pricePaise)}
      </TableCell>

      <TableCell align="right">
        <Typography sx={{ color: changeColor }}>
          {changePaise > 0 ? "+" : ""}
          {formatCurrency(changePaise)}
        </Typography>
      </TableCell>

      <TableCell align="right">
        <Typography sx={{ color: changeColor }}>
          {changePercentage > 0 ? "+" : ""}
          {changePercentage.toFixed(2)}%
        </Typography>
      </TableCell>

      <TableCell
        align="right"
        sx={{
          width: 250,
          whiteSpace: "nowrap",
        }}
      >
        <TradeActions symbol={stock.symbol} />
      </TableCell>
    </TableRow>
  );
}

export default memo(StockRow);
