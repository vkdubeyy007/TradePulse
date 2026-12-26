"use client";

import { IconButton, Tooltip } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../store/hooks";
import { toggleWatchlist } from "../watchlistSlice";

interface WatchlistButtonProps {
  symbol: string;
}

export default function WatchlistButton({
  symbol,
}: WatchlistButtonProps) {
  const dispatch = useAppDispatch();

  const isWatchlisted = useAppSelector((state) =>
    state.watchlist.symbols.includes(symbol)
  );

  const label = isWatchlisted
    ? `Remove ${symbol} from watchlist`
    : `Add ${symbol} to watchlist`;

  return (
    <Tooltip title={label}>
      <IconButton
        aria-label={label}
        aria-pressed={isWatchlisted}
        onClick={() =>
          dispatch(toggleWatchlist(symbol))
        }
        color={isWatchlisted ? "warning" : "default"}
        size="small"
      >
        {isWatchlisted ? (
          <StarIcon />
        ) : (
          <StarBorderIcon />
        )}
      </IconButton>
    </Tooltip>
  );
}
