# Token Portfolio - Starter Scaffold

This repository is a scaffold for the Token Portfolio frontend assignment.
It includes a Vite + React + TypeScript + Tailwind setup with Redux, Wagmi + RainbowKit and basic components.

## How to run

1. Install:
```
npm install
```

2. Run dev:
```
npm run dev
```

3. Build:
```
npm run build
```

## Notes
- The project uses CoinGecko public API (no API key required). Rate-limits may apply.
- Styling uses Tailwind; the theme is dark (as per Figma).
- This is a functional scaffold: you will need to run `npm install` to fetch dependencies.
- I included localStorage persistence hook and basic reducers to manage tokens and wallet info.

If you want, I can now:
- Expand components to match Figma pixel-for-pixel (fonts, spacing, colors).
- Add additional behaviors: pagination, sparkline mini-charts per row, trending tokens, infinite scroll, loading states visually.
- Prepare a deployable zip and walkthrough for running locally and deploying to Vercel.
