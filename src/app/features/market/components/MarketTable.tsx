"use client";

import { useState } from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tabs,
  Tab,
  Typography,
  InputAdornment,
  Chip,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useAppSelector } from "../../../store/hooks";
import { selectFilteredSymbols } from "../marketSelectors";
import StockRow from "./StockRow";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import WatchlistControls from
  "../../watchlist/components/WatchlistControls";
import {
  selectActiveWatchlistSymbols,
} from "../../watchlist/watchlistSelectors";

type MarketFilter = "all" | "watchlist";

export default function MarketTable() {
  const [search, setSearch] = useState("");

  const [filter, setFilter] =
    useState<MarketFilter>("all");

  const symbols = useAppSelector((state) =>
    selectFilteredSymbols(
      state,
      search,
      filter === "watchlist"
    )
  );

  const watchlistCount = useAppSelector(
    (state) => selectActiveWatchlistSymbols(state).length
  );

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <TextField
          fullWidth
          placeholder="Search by symbol or company name"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          size="small"
          slotProps={{
            input: {
              endAdornment: search.length > 0 ? (
                <InputAdornment position="start">
                  <IconButton
                    size="small"
                    aria-label="Clear search"
                    onClick={() => setSearch("")}
                    edge="end"
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ) : null,
            },
          }}
          sx={{
            mb: 2,
            maxWidth: 450,
            bgcolor: "background.paper",
          }}
        />
        <Chip
          label="Simulated market feed"
          color="success"
          variant="outlined"
        />
      </Box>

      <Tabs
        value={filter}
        onChange={(_, value: MarketFilter) =>
          setFilter(value)
        }
        aria-label="Market filters"
        sx={{ mb: 2 }}
      >
        <Tab label="All Stocks" value="all" />

        <Tab
          label={`Watchlist (${watchlistCount})`}
          value="watchlist"
        />
      </Tabs>

      <WatchlistControls />

      {filter === "watchlist" && (
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mb: 1 }}
        >
          {search.trim()
            ? "Clear search to reorder stocks."
            : "Drag the handle or use the arrow keys to reorder stocks."}
        </Typography>
      )}

      <TableContainer
        component={Paper}
        variant="outlined"
      >
        <Table sx={{ minWidth: 800 }}>
          <TableHead>
            <TableRow>
              <TableCell>Watch</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell align="right">
                LTP
              </TableCell>
              <TableCell align="right">
                Change
              </TableCell>
              <TableCell align="right">
                Change %
              </TableCell>
              <TableCell align="right">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {symbols.map((symbol) => (
              <StockRow
                key={symbol}
                symbol={symbol}
                reorderable={
                  filter === "watchlist" &&
                  search.trim() === ""
                }
              />
            ))}

            {symbols.length === 0 && (
              <TableRow>
                <TableCell colSpan={6}>
                  <Typography
                    align="center"
                    color="text.secondary"
                    sx={{ py: 4 }}
                  >
                    {search.trim()
                      ? "No matching stocks found."
                      : filter === "watchlist"
                        ? "Your watchlist is empty."
                        : "No stocks available."}
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}