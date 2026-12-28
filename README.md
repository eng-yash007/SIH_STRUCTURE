# EnergyNexus | A neighbourhood solar exchange

A rooftop can produce more electricity than the household uses during the day. What if the owner could see that surplus, compare a local offer with a grid export price, and track the value of a trade in a passbook?

[20-second video](energy-nexus/docs/demo/EnergyNexus.mp4) · [Phone layout](energy-nexus/docs/demo/dashboard360.jpg) · [LinkedIn draft](energy-nexus/docs/linkedin.md)

![Sample solar household dashboard](energy-nexus/docs/demo/dashboard1440.jpg)

## Present the concept

Open **Explore Concept Demo** or visit `/demo`. Each new demo login resets the sample wallet. You can also use **Fill demo credentials** on the login page with `demo@energynexus.in` and `energynexus123`. No API key, personal information or payment details required.

1. Look at Aarav’s meter. Generation of 24.5 kWh minus 6.3 kWh of household use leaves 18.2 kWh for sale.
2. Select **Sell surplus**, select 5 kWh and keep Energy Marketplace at 4.25 ENX/kWh. Confirm with **Sell Energy**. The example matches a buyer immediately.
3. Open **View Wallet**. The 21.25 ENX gross sale has two simulated 5% deductions of 1.06 each. The receipt credits 19.13 ENX.
4. Choose **Buy solar** and enter 2 kWh from Rajesh Solar Farm. Confirm the purchase. The 8.50 ENX purchase includes an additional 0.17 fee and 1.53 simulated tax.
5. Open the wallet again and refresh. Both receipts remain. Search a receipt ID in the ledger or use **Reset demo wallet** to start over.

| Event | Unsold rooftop generation | Wallet |
| --- | ---: | ---: |
| Start | 18.2 kWh | 1,000.00 ENX |
| Sale | 13.2 kWh | 1,019.13 ENX |
| Purchase | 13.2 kWh | 1,008.93 ENX |

Purchased credits are for consumption. They do not replenish rooftop generation. Try selling 14 kWh after the first sale, or buying 500 kWh, to see the limits. Enter amounts in 0.1 kWh steps. Fees, prices, tax rates and environmental estimates are illustrative.

![Wallet with net receipts](energy-nexus/docs/demo/wallet1440.jpg)

## Run locally

From the repository root, use Node.js 22 and npm. The React + TypeScript frontend uses Vite, Tailwind and Framer Motion.

```sh
cd energy-nexus/frontend
npm ci
npm run dev
```

Open http://localhost:3000. For a static demo run `npm run build` and serve `dist` with a fallback to index.html for client routes. The project includes a Vercel rewrite in the frontend folder.

### What runs where

- **Presentation mode** uses a browser-local ledger in `frontend/src/services/demoTransactionService.ts`. The wallet and meter derive from receipts in localStorage. Different browsers have independent balances. A new demo login clears that browser's sample history. Use a single tab for presentations.
- **Analytics** use illustrative data, including a seven-day sample meter CSV. The chart series, forecast, calculator, price suggestions and regional estimates are examples. They do not represent measured deployment results.
- **Optional API** uses Express, Zod and in-memory accounts. It supports signup, login, sample meter readings, wallet balance, orders and simulated market endpoints. The API is a separate prototype with gross prices in paise. Browser demo trades use net ENX and are not synced to the API. Server restart clears API data. No database is required.

From a second terminal at the repository root, run the optional API with the following commands.

```sh
cd energy-nexus/backend
npm ci
npm run dev
```

Health check at http://localhost:4000/health. The frontend defaults to this server. Set VITE_API_BASE_URL to change the address. Use dummy data only. The signup verification code is simulated.

| Endpoint | Purpose |
| --- | --- |
| POST /api/auth/demo | Get a bearer token for the shared API demo user |
| GET /api/energy/current-data | View meter and remaining surplus |
| POST /api/market/sell or /api/market/buy | Submit e.g. `{"energyKWh":5,"pricePaise":425}` |
| GET /api/market/orders | Read receipts for the authenticated user |
| GET /api/wallet/balance | Check wallet in paise |

### Checks

GitHub Actions runs `npm ci` and `npm run build` in each service. After installing both and building the backend, run `node --import tsx --test demo.test.mjs wallet.test.ts` from the backend directory. These tests cover authorization, settlement, rejected trades, inventory and reset.

### Prototype boundaries

ENX represents ₹1 only for the example. No money, cryptocurrency, carbon credits or electricity changes hands. The ledger reference is simulated. A pilot would require independent counterparties, verified interval meters, utility reconciliation, persistent transactions and user protections. Live AI pricing and on-chain settlement remain proposed extensions.
