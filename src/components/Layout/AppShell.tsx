import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Header from "./Header";
import Navigation from "./Navigation";

interface AppShellProps {
    children: ReactNode;
}

export default function AppShell({
    children,
}: AppShellProps) {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                bgcolor: "background.default",
            }}
        >
            <Header />

            <Navigation />

            <Container
                component="main"
                maxWidth="xl"
                sx={{
                    py: { xs: 2, md: 4 },
                }}
            >
                {children}
            </Container>
        </Box>
    );
}
