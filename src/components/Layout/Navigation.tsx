"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Box, Button, Badge } from "@mui/material";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import { useAppSelector } from "../../app/store/hooks";
import {
  selectUnreadAlertCount,
} from "../../app/features/alerts/alertsSelectors";

const navigationItems = [
  {
    label: "Market",
    href: "/",
    icon: ShowChartIcon,
  },
  {
    label: "Holdings",
    href: "/holdings",
    icon: AccountBalanceWalletOutlinedIcon,
  },
  {
    label: "Orders",
    href: "/orders",
    icon: ReceiptLongOutlinedIcon,
  },
  {
    label: "Alerts",
    href: "/alerts",
    icon: NotificationsNoneOutlinedIcon,
  },
];

export default function Navigation() {
  const pathname = usePathname();

  const unreadCount = useAppSelector(
    selectUnreadAlertCount
  );

  return (
    <Box
      component="nav"
      aria-label="Main navigation"
      sx={{
        display: "flex",
        gap: 1,
        px: { xs: 1, md: 3 },
        py: 1,
        bgcolor: "background.paper",
        borderBottom: 1,
        borderColor: "divider",
        overflowX: "auto",
      }}
    >
      {navigationItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        const isAlerts = item.href === "/alerts";

        return (
          <Button
            key={item.href}
            component={Link}
            href={item.href}
            startIcon={
              isAlerts ? (
                <Badge
                  badgeContent={unreadCount}
                  color="error"
                  max={99}
                >
                  <Icon />
                </Badge>
              ) : (
                <Icon />
              )
            }
            aria-current={isActive ? "page" : undefined}
            aria-label={
              isAlerts
                ? `Alerts, ${unreadCount} unread`
                : item.label
            }
            sx={{
              flexShrink: 0,
              px: 2,
              whiteSpace: "nowrap",
              color: isActive
                ? "primary.main"
                : "text.secondary",
              bgcolor: isActive
                ? "action.selected"
                : "transparent",
            }}
          >
            {item.label}
          </Button>
        );
      })}
    </Box>
  );
}
