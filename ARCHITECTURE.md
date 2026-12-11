# Truslay Architecture

## Two-Tier Model

```text
┌─────────────────────────────────────────────────────────────┐
│  FREE TIER: Truslay Inbox (This Repo)                       │
│  • URL: inbox.truslay.com                                   │
│  • Auth: None                                               │
│  • Storage: Local SQLite                                    │
│  • Features: All approval categories, Brand Exposure        │
│  • Target: Free users, Personal ($19.99/mo)                 │
└─────────────────────────────────────────────────────────────┘
         ↓ [Simple Link: "Upgrade to Firewall"]
┌─────────────────────────────────────────────────────────────┐
│  PAID TIER: Truslay Console (Separate Repo)                 │
│  • URL: console.truslay.com                                 │
│  • Auth: API Key (sk_...)                                   │
│  • Storage: Cloud (Postgres + Sui blockchain)               │
│  • Features: ApprovalProof, Compliance, SIEM, Swarm         │
│  • Target: Agency ($99/mo), Business ($299/mo),             │
│            Enterprise ($2,500+/mo)                          │
└─────────────────────────────────────────────────────────────┘
```

## Free Tier: Truslay Inbox

This repository. A local approval hub for AI agents.

- **Auth: none.** No login, no API key, no account. The app starts and works.
- **Storage: local only.** The SDK inbox writes a SQLite file (or a JSON
  journal when SQLite is not available). Data does not leave the machine.
- **Offline.** The server binds to `127.0.0.1` and makes no external calls.
- **Features.** Approvals for the Cost, Sponsored, Brand and Security
  categories, plus the Brand Exposure feed, history, stats and preferences.
- **Billing: none.** No Stripe, no license key, no quota, no prices in the UI.

### Hard rules for this tier

1. No external API calls. Only `127.0.0.1`.
2. No auth, no accounts, no license checks.
3. No payment code. The upgrade card is a plain link.
4. The Inbox keeps working on its own. It must not depend on the Console.

## Paid Tier: Truslay Console

Another product, in another repository. This repo does not import, call or
build it.

- **Auth:** API key that starts with `sk_`.
- **Storage:** cloud Postgres, plus Sui blockchain records after the audit.
- **Features:** ApprovalProof, Compliance (SOX, GDPR, Dubai AI Sandbox),
  SIEM integration (Splunk, Datadog) and multi-agent swarm coordination.

## The Upgrade Path

There is one connection between the tiers: a link.

- `src/components/FirewallUpsell.tsx` renders the card.
- The button `Upgrade to Firewall →` is an anchor to
  `https://console.truslay.com`, opened in a new tab.
- No state, no routing, no fetch, no shared session. The user leaves this app
  and starts again in the Console.

The card is shown at the bottom of the dashboard. It is a preview: the badge
says *Coming Soon — Audit in Progress* while the audit is open.

## Data Ownership

| | Inbox (free) | Console (paid) |
| --- | --- | --- |
| Where the data lives | Your disk | Truslay cloud |
| Who can read it | You | You and your team |
| Works offline | Yes | No |
| Audit trail | Local hash chain | ApprovalProof on Sui |

## Adding Features

- Inbox features go here, stay local, and add no sign-in.
- Cloud, chain, compliance or team features go in the Console repo. Link to
  them from the upsell card, do not build them here.
