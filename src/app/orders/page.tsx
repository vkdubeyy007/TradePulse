import { Box, Typography, Paper } from "@mui/material";

export default function OrdersPage() {
    return (
        <Box>
            <Typography variant="h4" gutterBottom>
                Orders
            </Typography>

            <Typography color="text.secondary">
                View your trading transaction history.
            </Typography>
        </Box>
    );
}
