# Briddhi · Investor Analytics Platform

Enterprise-grade analytics for **running investors only** (LUMPSUM and SIP).

## How to launch

Double-click `index.html` — opens in any modern browser (Chrome, Edge, Firefox). No build step, no server required.

## What's inside

| Page | What it covers |
|---|---|
| **Executive Overview** | AUM, active investors, fund coverage, inflow trend, risk mix, top investors, LUMPSUM vs SIP capital split |
| **Investors** | Full searchable book (BFT001–BFT018) with gender / risk / style filters. Click any row to open the investor's full portfolio. |
| **Fund Analytics** | AUM per fund, concentration index, LUMPSUM vs SIP per fund, holder counts, average tickets |
| **Geography** | Postal-code → city / division roll-up; capital coverage by region with data-quality flags |
| **Demographics** | Gender split, age brackets, gender-weighted AUM, acquisition channel performance |
| **Behavior & Sentiment** | Contribution-style segments, diversification histogram, sentiment scoring, repeat behavior, auto-generated signals |
| **Onboarding Pipeline** | Leads not yet converted, stage distribution, stalled-lead detection |

## Data source

- `Customer Onboarding List-updated.xlsx` → MOS sheet (running investors)
- `CUSTOMER UPDATE 21 04 2026.xlsx` (cross-referenced)
- `FundName` sheet → fund risk classifications

Snapshot date: **23 May 2026** · Currency: **BDT (৳)**.

## Refreshing data

Edit `assets/data.js`:
- `TRANSACTIONS` — investor contributions (each LUMPSUM/SIP row)
- `FUNDS` — fund master with risk classification
- `PIPELINE_LEADS` — onboarding leads
- `POSTAL_REGIONS` — postal code → area/city/division map

All derived metrics, charts and tables recompute automatically on reload.

## File map

```
BriddhiPlatform/
├── index.html          ← entry point
├── README.md
└── assets/
    ├── styles.css      ← visual system
    ├── data.js         ← dataset + helpers
    └── app.js          ← pages, charts, filters, modal
```
