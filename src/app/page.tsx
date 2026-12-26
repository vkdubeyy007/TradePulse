
"use client";

import {
  Box,
  Typography,
  Paper,
  Button,
  Stack,
} from "@mui/material";
import {
  useAppSelector,
  useAppDispatch,
} from "./store/hooks";
import {
  resetWallet,
} from "./features/trading/tradingSlice";

export default function MarketPage() {
  const dispatch = useAppDispatch();

  const balancePaise = useAppSelector(
    (state) => state.trading.balancePaise
  );

  console.log("balancePaise", balancePaise);

  const formattedBalance = new Intl.NumberFormat(
    "en-IN",
    {
      style: "currency",
      currency: "INR",
    }
  ).format(balancePaise / 100);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        TradePulse
      </Typography>

      <Typography color="text.secondary">
        Real-time stock trading simulator
      </Typography>

      <Paper
        variant="outlined"
        sx={{ p: 3, mt: 3, maxWidth: 420 }}
      >
        <Stack spacing={2}>
          <Typography color="text.secondary">
            Available wallet balance
          </Typography>

          <Typography variant="h4">
            {formattedBalance}
          </Typography>

          <Button
            variant="contained"
            onClick={() => dispatch(resetWallet())}
          >
            Reset Wallet
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
