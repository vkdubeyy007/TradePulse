"use client";

import { Box, Paper, Typography } from "@mui/material";
import { useAppSelector } from "../../../store/hooks";
import { formatCurrency } from "@/utils/currency";
import { selectPortfolioSummary } from "../tradingSelectors";

export default function PortfolioSummary() {
    const {
        investedPaise,
        currentValuePaise,
        pnlPaise,
        returnPercentage,
    } = useAppSelector(selectPortfolioSummary);

    const pnlColor =
        pnlPaise > 0
            ? "success.main"
            : pnlPaise < 0
                ? "error.main"
                : "text.secondary";

    const cards = [
        {
            label: "Invested amount",
            value: formatCurrency(investedPaise),
            color: "text.primary",
        },
        {
            label: "Current value",
            value: formatCurrency(currentValuePaise),
            color: "text.primary",
        },
        {
            label: "Unrealized P&L",
            value:
                (pnlPaise > 0 ? "+" : "") +
                formatCurrency(pnlPaise),
            color: pnlColor,
        },
        {
            label: "Overall return",
            value:
                (returnPercentage > 0 ? "+" : "") +
                returnPercentage.toFixed(2) + "%",
            color: pnlColor,
        },
    ];

    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, 1fr)",
                    lg: "repeat(4, 1fr)",
                },
                gap: 2,
            }}
        >
            {cards.map((card) => (
                <Paper
                    key={card.label}
                    variant="outlined"
                    sx={{ p: 2.5 }}
                >
                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        {card.label}
                    </Typography>

                    <Typography
                        variant="h5"
                        sx={{
                            mt: 1,
                            color: card.color,
                            fontWeight: 600,
                        }}
                    >
                        {card.value}
                    </Typography>
                </Paper>
            ))}
        </Box>
    );
}
