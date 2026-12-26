
import { Stack, Typography } from "@mui/material";

import AlertsPanel from
  "../features/alerts/components/AlertsPanel";

export default function AlertsPage() {
  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h4">
          Price Alerts
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ mt: 1 }}
        >
          Monitor stock prices using custom
          price-crossing alerts.
        </Typography>
      </div>

      <AlertsPanel />
    </Stack>
  );
}
