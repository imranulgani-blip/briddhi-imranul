# Publish — Decision Log

**Date:** 2026-05-23
**Project owner:** syed@eduintbd.com
**Decision:** Publish the Briddhi Investor Intel dashboard openly via Cloudflare Quick Tunnel with **no HTTP auth gate**.

## What this means in practice

- Anyone who obtains the `*.trycloudflare.com` URL has full read access to:
  - The full investor analytics dashboard (Overview, Investors, Funds, Geography, Demographics, Behavior, Pipeline, KYC pages)
  - **All linked customer documents under `/customer/` — National ID PDFs, signature images, bank statement PDFs, BO account confirmations, TIN certificates, nominee NIDs, and investment receipts** for every investor and onboarding lead with a folder.
- The URL is randomised (~ 30-character third-level subdomain) so it is hard to guess, but it is not a real secret. Treat it as a password — do not post in chat groups, screenshots, public docs.

## Risks explicitly accepted

- A screenshot of the URL bar reaching the wrong person = full PII exposure.
- A forwarded link to an unintended recipient = full PII exposure.
- Browser history on a shared device.
- Cloudflare's own request logs may include the URL.

## How to retract

- Close the PowerShell window running `cloudflared` — the URL goes dark immediately.
- Quick tunnels are ephemeral; a new URL is generated on each restart.

## How to add auth later (recommended next step)

Set environment variables before relaunching `server.ps1`:

```powershell
[Environment]::SetEnvironmentVariable("BRIDDHI_USER", "executive", "User")
[Environment]::SetEnvironmentVariable("BRIDDHI_PASS", "your-strong-password", "User")
```

The server will then enforce HTTP Basic Auth on every request, including documents. See [`PUBLISH.md`](./PUBLISH.md) for the full setup.

---

*This decision was made knowingly after Claude flagged the conflict between "documents must stay local" and "no password or login needed".*
