# EnergyNexus | Neighbourhood solar exchange

What if a household could see its spare rooftop solar generation, choose a price and show a neighbour exactly what they paid for?

EnergyNexus is a working **peer-to-peer trading simulation**. A single presenter controls two fictional households in Jaipur. The demo records energy credits and moves virtual tokens between wallets. It does not route electricity, issue cryptocurrency or process money.

[Watch the 28-second walkthrough](docs/EnergyNexus.mp4) · [LinkedIn draft](docs/linkedin.md)

![Asha receives 20 tokens for 4 kWh of solar credits. Kabir has 30 tokens left.](docs/trade.png)

## Run locally

Use Node.js 22 and npm. No database, API keys or external accounts are required.

```sh
git clone https://github.com/eng-yash007/SIH_STRUCTURE.git
cd SIH_STRUCTURE
npm ci
npm run dev
```

Open http://127.0.0.1:3000 and click **Log in to demo**. The public credentials are prefilled with `demo@energynexus.in` and `solar12`. Use only these sample credentials.

## Present one trade

1. **Asha, seller** — The sample meter shows 18 kWh generated and 6 kWh consumed during a three-hour window. The difference gives her 12 kWh to offer.
2. **Publish offer** — Keep the suggested 4 kWh at 5 tokens per kWh. Listing reserves 4 kWh. Both wallets stay unchanged.
3. **Continue as Kabir** — Review the offer against his 50-token balance. Confirm the purchase, or reduce the quantity to demonstrate a partial fill.
4. **Check both wallets** — A full purchase transfers 20 tokens to Asha. Kabir retains 30 and receives 4 solar credits. Asha has 8 kWh left. The passbook shows a receipt ID, timestamp, quantity, rate and total.
5. **Try a second scenario** — Reset, list 12 kWh at 5 tokens each and attempt to buy all 12. A 60-token order exceeds Kabir’s balance. Buy 2 instead, then switch to Asha and cancel the remaining 10. The completed purchase stays in the passbook.

## How it works

- React and Vite render the login, sample meter, role switch, offer form, wallets and passbook in [App.tsx](client/src/App.tsx).
- Express owns the market state. [The API](server/routes.ts) validates JSON with Zod and calculates settlement on the server. [Shared types](shared/market.ts) define inventory, offers and receipts.
- One open offer per session. Quantities use whole kWh and rates use 1–10 tokens/kWh. A trade conserves 50 tokens and 12 kWh of surplus across both homes. The server checks the current version before each market change. A stale submission returns HTTP 409 with the latest snapshot.
- Each login creates an isolated one-hour in-memory session using an HTTP-only cookie. Refresh preserves it. Reset restores initial balances. Logout, expiry or server restart ends access. The public login is for demonstration only. Roles share a session.

### API

Send JSON to `/api/demo` and retain the session cookie. Successful market responses include a new version. Use that version on the next change.

| Method | Body or action | Result |
| --- | --- | --- |
| POST | `{"action":"login","email":"demo@energynexus.in","password":"solar12"}` | New market |
| GET | No body | Current snapshot |
| POST | `{"action":"list","version":0,"units":4,"rate":5}` | Open offer |
| POST | `{"action":"buy","version":1,"units":4}` | Settle and issue receipt |
| POST | `cancel` or `reset` as action with current version | Release remaining offer or restore demo |
| POST | `{"action":"logout"}` | Clear session |

### Verification and hosting

```sh
npm run check
npm test
npm run build
npm start
```

GitHub Actions runs installation, type checking, API tests and the production build on pushes and pull requests. The production server serves both the UI and API. Keep dev dependencies installed for the existing Vite server imports. Use a single Node process with PORT set by your host and HOST=0.0.0.0 for a container. Static hosting alone cannot run this API.

## What remains a proposal

The original [concept notes](attached_assets/) and earlier dashboard components remain in the repository. The active demo focuses on settlement. The sample meter, households and prices are illustrative. The receipt is a server record without blockchain verification. There is no live AI pricing, grid integration or measured carbon impact.

A pilot would need independent accounts, verified interval meter data, utility coordination, persistent transactional storage and reconciliation against delivered energy. Forecasting and suggested prices could then be tested against real data. Any real settlement would need a separate review of local rules and payment arrangements.
