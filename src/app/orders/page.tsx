
import { Stack, Typography } from "@mui/material";
import OrdersTable from
    "../features/trading/components/OrdersTable";

export default function OrdersPage() {
    return (
        <Stack spacing={3}>
            <div>
                <Typography variant="h4">
                    Order History
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{ mt: 1 }}
                >
                    View your executed buy and sell transactions.
                </Typography>
            </div>

            <OrdersTable />
        </Stack>
    );
}
