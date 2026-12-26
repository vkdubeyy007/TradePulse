
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Providers from "./providers";
import AppShell from "../components/Layout/AppShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "TradePulse | Trading Simulator",
  description: "A real-time stock trading simulation platform",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <AppShell>
            {children}
          </AppShell>
        </Providers>
      </body>
    </html>
  );
}
