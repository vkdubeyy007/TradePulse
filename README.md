# TradePulse — Stock Trading Simulator

TradePulse is a responsive stock trading simulator built using Next.js, TypeScript, Redux Toolkit and Material UI. It provides a simulated trading experience with dynamic market prices, virtual wallet management, portfolio tracking, order history and price alerts.

## Features

- Simulated live stock price updates.
- Stock search and watchlist management.
- BUY and SELL order execution.
- Virtual wallet with an initial balance of ₹10,00,000.
- Order validation for insufficient funds, invalid quantities and insufficient holdings.
- Portfolio tracking with weighted average purchase cost.
- Live unrealized profit and loss calculations.
- Historical order execution records.
- Price-crossing alerts.
- Local storage persistence.
- Responsive user interface.
- Automated business logic tests.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework and App Router |
| TypeScript | Static type checking |
| React | Component-based user interface |
| Redux Toolkit | Centralized state management |
| Material UI | UI components and responsive styling |
| Vitest | Automated testing |
| Local Storage | Client-side persistence |
| Netlify | Application deployment |

## Getting Started

### Prerequisites

- A Node.js version compatible with the project's dependencies.
- npm
- Git

### Installation

```bash
git clone https://github.com/vkdubeyy007/TradePulse.git
cd TradePulse
npm ci
```

### Start the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Run Automated Tests

```bash
npm run test
```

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

The application follows a feature-based architecture, separating market data, trading operations, watchlist management and price alerts.

Redux Toolkit provides centralized state management. Market data is normalized using an entity adapter, enabling efficient stock lookup and granular component subscriptions.

Trading operations use Redux thunks for validation and coordination. Wallet balance, holdings and order history are updated together through a single reducer action.

Financial amounts are represented in integer paise to minimize floating-point precision issues. Portfolio valuation and unrealized profit and loss are derived from existing holdings and current market prices.

Client-side persistence restores user-related state after hydration. Reference comparisons prevent unnecessary local storage writes during market price updates.

## Performance Considerations

- Normalized market state.
- Memoized selectors.
- Granular Redux subscriptions.
- Memoized stock and holding rows.
- Reusable UI components.
- Derived portfolio calculations.
- Conditional persistence writes.
- Cleanup of subscriptions and market timers.

## Assumptions and Limitations

- Stock prices and transactions are simulated.
- No real money or brokerage integration is involved.
- Orders are executed immediately at the latest available simulated price.
- Brokerage charges, taxes and short selling are not supported.
- User data is stored locally in the browser.
- Price alerts are monitored while the application is running.
- No backend authentication or multi-device synchronization is implemented.

## AI-Assisted Development

AI tools were used to assist with architectural planning, TypeScript and Next.js learning, implementation guidance, debugging and test case preparation.

## Live Demo

[Add deployed Netlify URL]

## Author

Vaibhav Dubey