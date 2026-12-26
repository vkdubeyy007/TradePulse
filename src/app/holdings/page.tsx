
import { Stack, Typography } from "@mui/material";
import PortfolioSummary from
  "../features/trading/components/PortfolioSummary";
import HoldingsTable from
  "../features/trading/components/HoldingsTable";

export default function HoldingsPage() {
  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h4">
          My Holdings
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ mt: 1 }}
        >
          Track your investments and live portfolio
          performance.
        </Typography>
      </div>

      <PortfolioSummary />

      <HoldingsTable />
    </Stack>
  );
}
