"use client";

import { IconButton, Tooltip } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../store/hooks";
import { toggleWatchlist } from "../watchlistSlice";
import {
  selectActiveWatchlist,
  selectActiveWatchlistSymbols,
} from "../watchlistSelectors";

interface WatchlistButtonProps {
  symbol: string;
}

export default function WatchlistButton({
  symbol,
}: WatchlistButtonProps) {
  const dispatch = useAppDispatch();

  const isWatchlisted = useAppSelector((state) =>
    selectActiveWatchlistSymbols(state).includes(symbol)
  );

  const hasActiveWatchlist = useAppSelector(
    (state) => Boolean(selectActiveWatchlist(state))
  );

  const label = isWatchlisted
    ? `Remove ${symbol} from watchlist`
    : `Add ${symbol} to watchlist`;

  return (
    <Tooltip title={label}>
      <IconButton
        aria-label={label}
        aria-pressed={isWatchlisted}
        disabled={!hasActiveWatchlist}
        onClick={(event) => {
          event.stopPropagation();
          dispatch(toggleWatchlist(symbol));
        }}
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
