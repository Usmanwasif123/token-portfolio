# Token Portfolio

A cryptocurrency token portfolio dashboard built with **React, TypeScript, and Vite**. The project integrates CoinGecko for public cryptocurrency market data and uses Redux for application state management.

The goal is to provide a clean, dark-themed interface for viewing token information and managing portfolio-related data.

## Features

- **Cryptocurrency data:** Fetches public market data using the CoinGecko API.
- **State management:** Uses Redux reducers to manage token and wallet-related state.
- **Wallet integration:** Includes Wagmi and RainbowKit for wallet connectivity.
- **Persistent storage:** Includes a custom localStorage hook for retaining relevant application data.
- **Responsive UI:** Built with Tailwind CSS using a dark theme.
- **Modern frontend stack:** React, TypeScript, and Vite.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | UI development |
| TypeScript | Type safety |
| Vite | Development and build tooling |
| Redux | Application state management |
| Tailwind CSS | Styling |
| Wagmi | Ethereum wallet interaction |
| RainbowKit | Wallet connection UI |
| CoinGecko API | Cryptocurrency market data |
| localStorage | Client-side persistence |

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/Usmanwasif123/token-portfolio.git
```

Navigate into the project:

```bash
cd token-portfolio
```

Install dependencies:

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### Build for production

```bash
npm run build
```

## API Integration

The application uses the public [CoinGecko API](https://www.coingecko.com/en/api) to retrieve cryptocurrency market information.

- No API key is required for the current public API integration.
- Public API rate limits may apply.
- API availability and response limits are controlled by CoinGecko.

## Project Structure

```text
token-portfolio/
├── public/
│   └── images/
│       └── tokens/
├── src/
├── lib/
├── package.json
├── package-lock.json
├── tailwind.config.cjs
├── tsconfig.json
└── vite.config.mjs
```

## Development Notes

- Redux is used to organize token and wallet-related application state.
- A localStorage hook provides client-side persistence.
- Tailwind CSS handles the application's dark-themed styling.
- Wagmi and RainbowKit provide the wallet integration foundation.

## Live Demo

[View the deployed application](https://token-portfolio-ruby.vercel.app/)

## License

No license has been specified for this repository.
