# TradePulse — Stock Trading Simulator

TradePulse is a responsive, simulated stock trading
application built with Next.js, TypeScript, Redux Toolkit
and Material UI.

It provides live simulated market prices, multiple
watchlists, virtual order execution, portfolio tracking
and real-time price alerts.

## Live Demo

https://tradepulsetradingapp.netlify.app/

## Features

### Market

- Live simulated prices for 10 stocks.
- Configurable market tick rate.
- Green and red flashes for upward and downward
  price movements.
- Search by stock symbol or company name.
- Clear-search functionality.
- Click a stock row to open a prefilled trading ticket.

### Watchlists

- Create, rename and delete multiple watchlists.
- Add and remove stocks using a stock picker.
- Drag-and-drop stock reordering.
- Keyboard-accessible reordering.
- Independent stock ordering for each watchlist.
- Persistence across page reloads.
- Synchronization across browser tabs.

### Trading

- Initial virtual balance of ₹10,00,000.
- BUY and SELL market orders.
- Live estimated order value.
- Execution at the latest simulated market price.
- Insufficient balance and holdings validation.
- Positive integer quantity validation.
- Duplicate submission protection.
- Order confirmation and order history navigation.
- Persistent wallet balance and transaction history.

### Holdings

- Quantity and weighted average acquisition cost.
- Latest market price and current portfolio valuation.
- Unrealized profit and loss amount and percentage.
- Sorting by P&L, symbol and current value.
- Dynamic reordering as market prices change.
- Prefilled trading tickets from holding rows.
- Portfolio summary and persistent holdings.

### Price Alerts

- Above-target and below-target price alerts.
- Price-crossing detection.
- Active and triggered alert status.
- Individual notifications for simultaneous alerts.
- Persistent unread notification badge.
- Alert deletion and persistence.
- Previously triggered alerts are not replayed on reload.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework and App Router |
| TypeScript | Static type safety |
| React | Component-based user interface |
| Redux Toolkit | Centralized state management |
| Material UI | Responsive UI and design system |
| Vitest | Automated testing |
| Local Storage | Browser persistence |
| Netlify | Preview deployment |

## Getting Started

### Prerequisites

- A Node.js version compatible with the project's
  dependencies.
- npm
- Git

### Installation

```bash
git clone https://github.com/vkdubeyy007/TradePulse.git
cd TradePulse
npm ci
```

### Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Automated Tests

```bash
npm run test
```

The application includes 54 automated tests covering:

- Trading engine calculations and transaction validation.
- Alert crossing and notification transitions.
- Watchlist creation, renaming, deletion and reordering.
- Legacy watchlist data migration.
- Holdings sorting and dynamic valuation.
- Market price updates and invalid price protection.
- Stock entity reference preservation.
- Consecutive simulated market updates.

### Code Quality Checks

```bash
npx tsc --noEmit
npx eslint .
```

### Production Build

```bash
npm run build
npm run start
```

## Architecture and Design Decisions

The application follows a feature-based architecture
that separates market data, trading operations,
watchlist management and price alerts.

### State Management

Redux Toolkit provides centralized state management.

Market data is normalized using createEntityAdapter
to support efficient stock lookup, structural sharing
and granular component subscriptions.

Watchlists store ordered stock symbols rather than
duplicating market price data.

### Trading Engine

Redux thunks coordinate order validation and execution.

Wallet balance, holdings and order history are updated
atomically through a single reducer action.

Financial amounts are represented using integer paise
to minimize floating-point precision errors.

### Derived State

Memoized selectors calculate portfolio valuation,
unrealized profit and loss, filtered stock lists
and sorted holdings without duplicating derived
values in the Redux store.

### Market Feed

A centralized market feed generates simulated price
updates. The tick rate is configurable through
TICKS_PER_SECOND in src/app/services/marketFeed.ts.

The default rate is 10 ticks per second.

The application has also been manually exercised
with the tick rate configured to 60 ticks per second.

### Persistence

Trading data, alerts and watchlists are stored locally
in the browser.

Watchlists use an independent persistence key and
browser storage events for cross-tab synchronization.

Persisted watchlist data supports migration from the
original single-watchlist schema.

Cross-tab watchlist synchronization uses a
last-write-wins approach.

### Accessibility

Keyboard-accessible reordering buttons and arrow-key
controls provide alternatives to drag-and-drop.

Trading actions, form controls and navigation include
accessible labels.

## Performance Considerations

- Normalized market entities.
- Granular Redux subscriptions.
- Memoized selectors and row components.
- Structural sharing for unchanged stock entities.
- Shallow equality checks for sorted holdings.
- Selective persistence writes.
- Centralized market feed.
- Cleanup of timers and event subscriptions.

## Assumptions and Limitations

- All stock prices and transactions are simulated.
- No real money or brokerage integration is involved.
- Orders execute immediately at the latest simulated
  market price.
- Brokerage charges, taxes and short selling are
  not supported.
- User data is persisted locally in the browser.
- Watchlists synchronize across tabs within the same
  browser origin.
- Wallet and order data are not synchronized across
  independent tabs or devices.
- Price alerts are monitored while the application
  is running.
- No backend authentication or multi-device
  synchronization is implemented.
- Duplicate submission protection is client-side.
  A production trading system would additionally
  require server-side idempotency and transaction
  validation.

## Author

Vaibhav Dubey