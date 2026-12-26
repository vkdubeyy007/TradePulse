import { Box, Typography, Paper } from "@mui/material";

export default function MarketPage() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Market Overview
      </Typography>

      <Typography color="text.secondary">
        Monitor stock prices and manage your trades.
      </Typography>

      <Paper variant="outlined" sx={{ p: 4, mt: 3 }}>
        <Typography color="text.secondary">
          Market data will appear here.
        </Typography>
      </Paper>
    </Box>
  );
}
