# Truslay Inbox

Free, local-first approval hub for AI agents. The agent asks for permission.
You approve or reject. Nothing leaves your computer.

## What it does

- **Approvals.** Pending requests from the agent, with **Approve** and
  **Reject**. A sponsored ad shows the 🏷️ PATROCINADO badge and three buttons:
  *Ver oferta completa*, *Aceptar y ejecutar* and *Rechazar*.
- **Brand exposure.** Ads that only mention a brand do not block the agent.
  The inbox logs them and groups them by brand, with counts and sources.
- **History and stats.** Resolved decisions, approval rate, spend and time
  saved.
- **Preferences.** Ad categories, maximum ads per day, blocked brands and
  ignored brands.
- **Firewall section.** A preview only. It shows *Coming Soon — Audit in
  Progress* and no prices.

The UI is React 19, Vite and Tailwind. The local server is Express. Sample
data in `src/data/mockApprovals.ts` fills an empty store.

## How to run

You need Node 20 or newer. Tested on Node 24.

```bash
npm install

npm run server   # API on http://127.0.0.1:3002
npm run dev      # UI on http://127.0.0.1:5188
```

Open http://127.0.0.1:5188. The UI reads the API at port 3002.

Other scripts:

```bash
npm run build     # type check and production build
npm run preview   # serve the build
npm run lint      # oxlint
```

### The server and the SDK

The server loads the real inbox from the SDK checkout next to this folder:
`../WebMCPcss_V2/src/truslay/inbox.ts`.

| Variable            | Default                                  | Meaning                     |
| ------------------- | ---------------------------------------- | --------------------------- |
| `PORT`              | `3002`                                   | API port                    |
| `TRUSLAY_SDK_INBOX` | `../WebMCPcss_V2/src/truslay/inbox.ts`   | Path to the SDK inbox file  |
| `TRUSLAY_INBOX_DB`  | `truslay-inbox.sqlite` in the temp folder | Local data file             |

If the SDK file is not there, the server keeps the data in memory. The UI then
works the same way, and the data is lost when the server stops.

## Free: no billing

The Inbox is free. The SDK is free too.

- No sign-up, no license key, no quota and no payment.
- No prices anywhere in the UI.
- The Firewall section is a preview. It is not for sale yet.
- No code here calls a payment service.

## Data stays on your machine

The server listens on `127.0.0.1` only. It makes no external network calls.
The only file it writes is the local inbox file. The UI shows sample data until
the SDK store has data.

## Two tiers

This app is the free tier. The paid Console is a separate product. See
[ARCHITECTURE.md](ARCHITECTURE.md) for the model and the rules.

## License

Proprietary. Copyright (c) 2026 Truslay. All rights reserved. See
[LICENSE](LICENSE).
