"use client";

import {
    AppBar,
    Toolbar,
    Box,
    Typography,
} from "@mui/material";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import { useAppSelector } from "../../app/store/hooks";
import { formatCurrency } from "@/utils/currency";

export default function Header() {
    const balancePaise = useAppSelector(
        (state) => state.trading.balancePaise
    );

    return (
        <AppBar
            position="sticky"
            color="inherit"
            elevation={0}
            sx={{
                borderBottom: 1,
                borderColor: "divider",
            }}
        >
            <Toolbar sx={{ justifyContent: "space-between", gap: 2 }}>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            p: 1,
                            bgcolor: "primary.main",
                            color: "primary.contrastText",
                            borderRadius: 2,
                        }}
                    >
                        <ShowChartIcon />
                    </Box>

                    <Box>
                        <Typography variant="h6">
                            TradePulse
                        </Typography>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            Trading simulator
                        </Typography>
                    </Box>
                </Box>

                <Box sx={{ textAlign: "right" }}>
                    <Typography
                        variant="caption"
                        color="text.secondary"
                    >
                        Available balance
                    </Typography>

                    <Typography
                        variant="subtitle1"
                        sx={{ fontWeight: 700 }}
                    >
                        {formatCurrency(balancePaise)}
                    </Typography>
                </Box>
            </Toolbar>
        </AppBar>
    );
}
