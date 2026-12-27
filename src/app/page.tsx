import {
  Box,
  Typography,
  Chip,
} from "@mui/material";
import MarketTable from "./features/market/components/MarketTable";

export default function MarketPage() {
  return (
    <Box>
      {/* <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" gutterBottom>
            Market Overview
          </Typography>

          <Typography color="text.secondary">
            Monitor simulated live stock prices.
          </Typography>
        </Box>

        <Chip
          label="Simulated market feed"
          color="success"
          variant="outlined"
        />
      </Box> */}

      <MarketTable />
    </Box>
  );
}
