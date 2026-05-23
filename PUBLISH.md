# Publishing Briddhi to your executive

This setup gives your executive a public HTTPS URL while keeping every NID,
signature, bank statement and BO account PDF **on your PC**. Nothing uploads
to the cloud — Cloudflare just relays the traffic.

## Architecture (1 sentence)

`Executive's browser → Cloudflare's edge → encrypted tunnel → your PC's server → /Customer/ documents on disk`

## One-time setup (≈ 5 minutes)

### Step 1 — Install Cloudflare Tunnel client

Open **PowerShell as Administrator** and run:

```powershell
winget install --id Cloudflare.cloudflared
```

(If `winget` is unavailable, download the Windows installer from
<https://github.com/cloudflare/cloudflared/releases/latest> — pick the
`cloudflared-windows-amd64.msi` asset.)

Verify:

```powershell
cloudflared --version
```

### Step 2 — Set your access credentials

These guard the tunnel — only people with the password can reach the
platform. Pick something strong; share it with your executive only.

```powershell
$env:BRIDDHI_USER = "executive"
$env:BRIDDHI_PASS = "Briddhi#2026-WatershedKite"
```

To make them persistent across PowerShell sessions (recommended):

```powershell
[Environment]::SetEnvironmentVariable("BRIDDHI_USER", "executive", "User")
[Environment]::SetEnvironmentVariable("BRIDDHI_PASS", "Briddhi#2026-WatershedKite", "User")
```

Then close & reopen PowerShell.

### Step 3 — Start the local server

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File "C:\Users\farha\OneDrive\Desktop\Office\BriddhiPlatform\server.ps1"
```

You should see `Listening on http://localhost:5173/`. Leave this window open
(minimize it).

### Step 4 — Start the tunnel (separate PowerShell window)

```powershell
cloudflared tunnel --url http://localhost:5173
```

After a few seconds it prints something like:

```
+--------------------------------------------------------------------------------------------+
|  Your quick Tunnel has been created! Visit it at (it may take some time to be reachable):  |
|  https://watershed-orange-investor-briddhi.trycloudflare.com                               |
+--------------------------------------------------------------------------------------------+
```

That URL is what you send to your executive. Leave this window open too.

### Step 5 — Send the executive these three things

> **Briddhi Investor Intel — login link**
>
> URL: <https://your-generated.trycloudflare.com>
> Username: `executive`
> Password: `Briddhi#2026-WatershedKite`
>
> Bookmark the URL — it stays the same as long as the tunnel keeps running.

## Daily operation

**To bring it up:** open two PowerShell windows, run Step 3 in one and Step 4
in the other.

**To shut it down:** close both PowerShell windows. The URL becomes
unreachable instantly — no data persists in Cloudflare.

**When your PC sleeps or restarts:** the tunnel goes down. Re-run Step 4 to
get a **new** URL (quick tunnels are ephemeral). Send the new URL to your
executive.

## Want a permanent URL that survives restarts?

Quick tunnels get a new URL each restart. If you want a persistent address
(e.g. `briddhi.example.com`), upgrade to a **named tunnel** — requires a
free Cloudflare account and a domain. Ask and we can wire that up.

## Security notes

- **Data residency:** every file (NIDs, signatures, bank docs) stays on
  `C:\Users\farha\OneDrive\Desktop\Office\Customer\`. Cloudflare relays
  bytes but never stores them.
- **Encryption:** the executive's browser to Cloudflare is HTTPS.
  Cloudflare to your PC is also encrypted (cloudflared's own TLS).
- **Auth:** HTTP Basic Auth is fine over HTTPS. To rotate the password,
  just change `BRIDDHI_PASS` and restart `server.ps1`.
- **Audit:** to see who connected, scroll the cloudflared window — every
  request prints with timestamp and source IP.
- **Concurrency:** the PowerShell server handles one request at a time.
  Fine for one executive; if 3+ people use it simultaneously, page loads
  will queue. Tell us if that becomes an issue.

## Alternative: ngrok (faster but rotating URL)

If you'd rather skip Cloudflare:

```powershell
winget install --id Ngrok.Ngrok
ngrok config add-authtoken <your-token-from-ngrok.com>
ngrok http 5173
```

ngrok prints a URL like `https://abc123.ngrok-free.app`. Basic Auth still
works (the credentials you set in Step 2 are enforced by `server.ps1`,
regardless of which tunnel you use).

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Browser keeps asking for password | Wrong creds, or env vars not exported in the PS window where you ran `server.ps1` | Close that window, re-run `$env:BRIDDHI_USER/PASS`, then re-run `server.ps1` |
| Tunnel URL returns 502 | `server.ps1` not running, or running on a different port | Check the server window — should show `Listening on http://localhost:5173/` |
| Document chip opens a 401 | Tunnel session expired in the browser | Refresh the dashboard tab; basic auth carries over |
| Investor sees a blank page | Cloudflared connected but server.ps1 crashed | Check the server window for errors; restart it |
