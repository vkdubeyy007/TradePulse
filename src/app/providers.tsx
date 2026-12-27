"use client";

import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { Provider } from "react-redux";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { makeStore } from "./store/store";
import theme from "./theme/theme";
import MarketFeed from "./features/market/MarketFeed";
import { initializePersistence } from "./services/persistence";
import AlertNotifier from "@/components/AlertNotifier";

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({
  children,
}: ProvidersProps) {
  const [store] = useState(makeStore);

  useEffect(() => {
    const unsubscribe = initializePersistence(store);
    return unsubscribe;
  }, [store]);

  return (
    <AppRouterCacheProvider>
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <AlertNotifier />
          <CssBaseline />
          <MarketFeed />
          {children}
        </ThemeProvider>
      </Provider>
    </AppRouterCacheProvider>
  );
}
