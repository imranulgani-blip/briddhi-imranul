# =========================================================
#  Briddhi Investor Intel - One-click share
#  Double-click share.bat to run this.
#  Close this window to stop sharing instantly.
# =========================================================

$ErrorActionPreference = 'SilentlyContinue'
$Host.UI.RawUI.WindowTitle = 'Briddhi - Sharing Dashboard'

# Fixed-friendly login your friend will type once.
# Browsers remember it after the first time.
$SHARE_USER = 'briddhi'
$SHARE_PASS = 'share-2026'

$ROOT = Split-Path -Parent $MyInvocation.MyCommand.Path
$SHARE_PORT = 5174   # separate from the dev preview on :5173

Clear-Host
Write-Host ''
Write-Host '  =====================================================' -ForegroundColor DarkCyan
Write-Host '   BRIDDHI INVESTOR INTEL  -  Share Link' -ForegroundColor White
Write-Host '  =====================================================' -ForegroundColor DarkCyan
Write-Host ''

# --- Check cloudflared -----------------------------------
$cf = Get-Command cloudflared -ErrorAction SilentlyContinue
if (-not $cf) {
    Write-Host '  cloudflared is not installed.' -ForegroundColor Red
    Write-Host ''
    Write-Host '  Run this in PowerShell (Administrator) once:' -ForegroundColor Yellow
    Write-Host '    winget install --id Cloudflare.cloudflared' -ForegroundColor Cyan
    Write-Host ''
    Read-Host '  Press Enter to close'
    exit
}

# --- Start the local auth-protected server ---------------
Write-Host '  Starting protected local server...' -ForegroundColor Yellow

$env:BRIDDHI_USER = $SHARE_USER
$env:BRIDDHI_PASS = $SHARE_PASS

# Rewrite the server script to use the share port for this session
$srcPath = Join-Path $ROOT 'server.ps1'
$src = Get-Content $srcPath -Raw
$srcShare = $src -replace 'localhost:5173', ('localhost:{0}' -f $SHARE_PORT)
$tmpSrv = Join-Path $env:TEMP ('briddhi_share_server_{0}.ps1' -f (Get-Random))
Set-Content -LiteralPath $tmpSrv -Value $srcShare -Encoding utf8

$serverProc = Start-Process -FilePath 'powershell' `
    -ArgumentList '-NoProfile','-ExecutionPolicy','Bypass','-File',$tmpSrv `
    -PassThru -WindowStyle Hidden

Start-Sleep -Seconds 2

# --- Start the Cloudflare tunnel -------------------------
Write-Host '  Opening secure tunnel via Cloudflare...' -ForegroundColor Yellow
Write-Host '  (this takes about 10 seconds)' -ForegroundColor Gray
Write-Host ''

$log = Join-Path $env:TEMP 'briddhi_cf.log'
Remove-Item $log -Force -ErrorAction SilentlyContinue
Remove-Item "$log.err" -Force -ErrorAction SilentlyContinue

$tunnelProc = Start-Process -FilePath 'cloudflared' `
    -ArgumentList 'tunnel','--url',('http://localhost:{0}' -f $SHARE_PORT),'--http-host-header',('localhost:{0}' -f $SHARE_PORT),'--no-autoupdate' `
    -RedirectStandardOutput $log -RedirectStandardError "$log.err" `
    -PassThru -WindowStyle Hidden

# Wait for the URL to be emitted
$url = $null
$tries = 0
while (-not $url -and $tries -lt 30) {
    Start-Sleep -Milliseconds 500
    $tries++
    $combined = ''
    if (Test-Path $log)    { $combined += Get-Content $log -Raw }
    if (Test-Path "$log.err") { $combined += Get-Content "$log.err" -Raw }
    if ($combined) {
        $m = [regex]::Match($combined, 'https://[a-zA-Z0-9-]+\.trycloudflare\.com')
        if ($m.Success) { $url = $m.Value }
    }
}

if (-not $url) {
    Write-Host '  Could not get a public URL. Check your internet connection.' -ForegroundColor Red
    Stop-Process -Id $tunnelProc.Id -Force -ErrorAction SilentlyContinue
    Stop-Process -Id $serverProc.Id -Force -ErrorAction SilentlyContinue
    Remove-Item $tmpSrv -Force -ErrorAction SilentlyContinue
    Read-Host '  Press Enter to close'
    exit
}

# Copy URL to clipboard
Set-Clipboard -Value $url

# --- Display the share details --------------------------
Clear-Host
Write-Host ''
Write-Host '  =====================================================' -ForegroundColor Green
Write-Host '         YOUR SHARE LINK IS READY' -ForegroundColor White
Write-Host '  =====================================================' -ForegroundColor Green
Write-Host ''
Write-Host '   Send these 3 lines to your friend:' -ForegroundColor Gray
Write-Host ''
Write-Host '   ----------------------------------------------------' -ForegroundColor DarkGray
Write-Host '   URL:  ' -NoNewline -ForegroundColor Yellow
Write-Host $url -ForegroundColor Cyan
Write-Host '   User: ' -NoNewline -ForegroundColor Yellow
Write-Host $SHARE_USER -ForegroundColor White
Write-Host '   Pass: ' -NoNewline -ForegroundColor Yellow
Write-Host $SHARE_PASS -ForegroundColor White
Write-Host '   ----------------------------------------------------' -ForegroundColor DarkGray
Write-Host ''
Write-Host '   The URL has been copied to your clipboard.' -ForegroundColor Green
Write-Host '   Paste (Ctrl+V) into WhatsApp, email, or Messenger.' -ForegroundColor Green
Write-Host ''
Write-Host '  -----------------------------------------------------' -ForegroundColor DarkYellow
Write-Host '   To STOP sharing: just close this window.' -ForegroundColor Yellow
Write-Host '   The link goes dark immediately when you do.' -ForegroundColor Yellow
Write-Host '  -----------------------------------------------------' -ForegroundColor DarkYellow
Write-Host ''
Write-Host '   Tip: your friend types the password ONCE -' -ForegroundColor Gray
Write-Host '   their browser remembers it.' -ForegroundColor Gray
Write-Host ''

# Hold the window open until user closes
try {
    Wait-Process -Id $tunnelProc.Id -ErrorAction Stop
} catch {
    # tunnel exited
}

# Cleanup
Stop-Process -Id $tunnelProc.Id -Force -ErrorAction SilentlyContinue
Stop-Process -Id $serverProc.Id -Force -ErrorAction SilentlyContinue
Remove-Item $tmpSrv -Force -ErrorAction SilentlyContinue
