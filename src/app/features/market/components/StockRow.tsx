"use client";

import { memo, useState } from "react";
import type { DragEvent } from "react";
import {
  TableRow,
  TableCell,
  Typography,
  Stack,
  IconButton,
  Tooltip,
  Button,
} from "@mui/material";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../store/hooks";
import { formatCurrency } from "@/utils/currency";
import { marketSelectors } from "../marketSlice";
import WatchlistButton from "../../watchlist/components/WatchlistButton";
import TradeActions from "../../trading/components/TradeActions";
import {
  selectActiveWatchlist,
} from "../../watchlist/watchlistSelectors";
import {
  moveWatchlistSymbol,
} from "../../watchlist/watchlistSlice";
import type {
  OrderSide,
} from "../../trading/tradingTypes";
const DRAG_TYPE =
  "application/x-tradepulse-watchlist";

interface StockRowProps {
  symbol: string;
  reorderable?: boolean;
}

function StockRow({
  symbol,
  reorderable = false,
}: StockRowProps) {
  const dispatch = useAppDispatch();

  const [ticketSide, setTicketSide] =
    useState<OrderSide | null>(null);

  const stock = useAppSelector((state) =>
    marketSelectors.selectById(
      state.market,
      symbol
    )
  );

  const activeList = useAppSelector((state) =>
    reorderable
      ? selectActiveWatchlist(state)
      : undefined
  );

  const currentIndex =
    activeList?.symbols.indexOf(symbol) ?? -1;

  const canMoveUp = currentIndex > 0;

  const canMoveDown =
    currentIndex >= 0 &&
    currentIndex <
    (activeList?.symbols.length ?? 0) - 1;

  function moveStock(direction: -1 | 1) {
    if (!activeList || currentIndex === -1) {
      return;
    }

    const targetSymbol =
      activeList.symbols[currentIndex + direction];

    if (!targetSymbol) return;

    dispatch(
      moveWatchlistSymbol({
        watchlistId: activeList.id,
        symbol,
        targetSymbol,
      })
    );
  }

  function handleDragStart(
    event: DragEvent<HTMLButtonElement>
  ) {
    if (!activeList) return;

    event.stopPropagation();

    event.dataTransfer.effectAllowed = "move";

    event.dataTransfer.setData(
      DRAG_TYPE,
      JSON.stringify({
        watchlistId: activeList.id,
        symbol,
      })
    );
  }

  function handleDragOver(
    event: DragEvent<HTMLTableRowElement>
  ) {
    if (
      reorderable &&
      event.dataTransfer.types.includes(DRAG_TYPE)
    ) {
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
    }
  }

  function handleDrop(
    event: DragEvent<HTMLTableRowElement>
  ) {
    if (!reorderable || !activeList) return;

    event.preventDefault();
    event.stopPropagation();

    try {
      const data = JSON.parse(
        event.dataTransfer.getData(DRAG_TYPE)
      );

      if (
        data?.watchlistId !== activeList.id ||
        typeof data?.symbol !== "string"
      ) {
        return;
      }

      dispatch(
        moveWatchlistSymbol({
          watchlistId: activeList.id,
          symbol: data.symbol,
          targetSymbol: symbol,
        })
      );
    } catch {
      // Ignore invalid drag data.
    }
  }

  if (!stock) return null;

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

  const flashClass =
    stock.tickDirection === "UP"
      ? "price-flash-up"
      : stock.tickDirection === "DOWN"
        ? "price-flash-down"
        : "";

  return (
    <TableRow
      hover
      onClick={() => setTicketSide("BUY")}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      sx={{ cursor: "pointer" }}
    >
      <TableCell
        onClick={(event) => event.stopPropagation()}
      >
        <Stack sx={{ direction: "row", alignItems: "center", spacing: 0.5 }}
        >

          <WatchlistButton symbol={stock.symbol} />

          {reorderable && activeList && (
            <>
              <Tooltip title="Drag to reorder or use arrow keys">
                <IconButton
                  draggable
                  size="small"
                  aria-label={
                    `Reorder ${symbol}, position ` +
                    `${currentIndex + 1} of ` +
                    `${activeList.symbols.length}. ` +
                    "Use up or down arrow keys."
                  }
                  onDragStart={handleDragStart}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowUp") {
                      event.preventDefault();
                      moveStock(-1);
                    }

                    if (event.key === "ArrowDown") {
                      event.preventDefault();
                      moveStock(1);
                    }
                  }}
                  sx={{ cursor: "grab" }}
                >
                  <DragIndicatorIcon fontSize="small" />
                </IconButton>
              </Tooltip>

              <Stack spacing={0}>
                <IconButton
                  size="small"
                  disabled={!canMoveUp}
                  aria-label={`Move ${symbol} up`}
                  onClick={() => moveStock(-1)}
                  sx={{ p: 0 }}
                >
                  <KeyboardArrowUpIcon fontSize="small" />
                </IconButton>

                <IconButton
                  size="small"
                  disabled={!canMoveDown}
                  aria-label={`Move ${symbol} down`}
                  onClick={() => moveStock(1)}
                  sx={{ p: 0 }}
                >
                  <KeyboardArrowDownIcon fontSize="small" />
                </IconButton>
              </Stack>
            </>
          )}
        </Stack>
      </TableCell>

      <TableCell>
        <Button
          color="inherit"
          aria-label={`Open trade ticket for ${symbol}`}
          onClick={(event) => {
            event.stopPropagation();
            setTicketSide("BUY");
          }}
          sx={{
            p: 0,
            minWidth: 0,
            fontWeight: 600,
            textTransform: "none",
          }}
        >
          {stock.symbol}
        </Button>

        <Typography sx={{ display: "block", color: "text.secondary", variant: "caption" }}
        >
          {stock.name}
        </Typography>
      </TableCell>

      <TableCell align="right">
        <span
          key={`${stock.symbol}-${stock.tickVersion ?? 0}`}
          className={`live-price ${flashClass}`}
        >
          {formatCurrency(stock.pricePaise)}
        </span>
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
        onClick={(event) => event.stopPropagation()}
        sx={{
          width: 180,
          whiteSpace: "nowrap",
        }}
      >
        <TradeActions
          symbol={stock.symbol}
          ticketSide={ticketSide}
          onTicketSideChange={setTicketSide}
        />
      </TableCell>
    </TableRow>
  );
}

export default memo(StockRow);