# Atlas Admin Prototype

This repository contains a polished static prototype for a fund admin operations platform.

It is designed for product demos and shows how multiple specialist agents can help fund admins and fund accountants with day-to-day workflows such as:

- bank statement extraction and reconciliation
- capital call reminder follow-up
- missing KPI follow-up for portfolio companies
- fund setup and PDF-based data import
- one-pager creation from client templates

## Prototype Highlights

- professional fund-admin landing page
- multi-agent Operations Inbox
- chat-first assistant workflows
- extraction-first bank statement flow
- transaction-by-transaction reconciliation review
- editable review decisions with citations/evidence blocks
- template-driven one-pager workflow with real PPT draft download
- fund setup import workflow from uploaded PDF-style documents

## Project Structure

- [index.html](/Users/naveenkumarpatil/Documents/fund-admin-bank-reconcilation/index.html): main prototype markup
- [styles.css](/Users/naveenkumarpatil/Documents/fund-admin-bank-reconcilation/styles.css): visual system and layout
- [app.js](/Users/naveenkumarpatil/Documents/fund-admin-bank-reconcilation/app.js): demo state and agent interactions
- [docs/requirements.md](/Users/naveenkumarpatil/Documents/fund-admin-bank-reconcilation/docs/requirements.md): gathered product requirements
- [setup-demo.sh](/Users/naveenkumarpatil/Documents/fund-admin-bank-reconcilation/setup-demo.sh): quick setup and local launch script

## Quick Start

On a different machine, the fastest path is:

```bash
cd /path/to/fund-admin-bank-reconcilation
chmod +x setup-demo.sh
./setup-demo.sh
```

By default the script starts the prototype at:

```text
http://localhost:8000
```

## What The Setup Script Does

- checks for a local static file server option
- prefers `python3 -m http.server`
- falls back to `python -m http.server`, `ruby -run -e httpd`, or `php -S`
- starts the demo server from the project root
- prints the exact local URL
- optionally opens the app automatically on macOS if `open` is available

## Manual Run

If you prefer to run the app manually:

```bash
cd /path/to/fund-admin-bank-reconcilation
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Environment Notes

- This is a static prototype. There is no build step and no package install step.
- Internet access is helpful because the prototype loads Google Fonts and the browser PPT library from a CDN.
- If the machine is fully offline, the core UI still renders, but some visual assets or the PPT download flow may not behave exactly the same.

## Demo Flow

Recommended PM demo sequence:

1. Open the landing page and show the Operations Inbox.
2. Open the `Collections Agent` and `Portfolio Reporting Agent` health-check prompts.
3. Open the `Bank Reconciliation Agent` and walk through upload, extraction, and reconciliation review.
4. Open the `Fund Setup & Import Agent` and show PDF-to-import drafting.
5. Open the `One-Pager Studio Agent` and generate/download the PPT draft.

## Troubleshooting

- If the app does not load, make sure the local server is running from the repository root.
- If the chat panel does not appear, refresh the page once.
- If the PPT draft does not download, confirm the machine has internet access to load the PPT browser library from the CDN.
- If port `8000` is busy, run the setup script with a different port:

```bash
PORT=8080 ./setup-demo.sh
```
