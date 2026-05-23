# Briddhi static server - serves BriddhiPlatform at / and Customer at /customer
# HTTP Basic Auth: set BRIDDHI_USER and BRIDDHI_PASS env vars before launching.
# Defaults are intentionally weak so you MUST change them before publishing.

$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add('http://localhost:5173/')
$listener.Start()

$root     = 'C:\Users\farha\OneDrive\Desktop\Office\BriddhiPlatform'
$customer = 'C:\Users\farha\OneDrive\Desktop\Office\Customer'

# ---- Auth -------------------------------------------------------------
# Auth is OPT-IN. If BRIDDHI_PASS is unset, the server runs without auth
# (fine for local dev). Set both BRIDDHI_USER and BRIDDHI_PASS before you
# expose it via a tunnel.
$authEnabled  = [bool]$env:BRIDDHI_PASS
$authUser     = if ($env:BRIDDHI_USER) { $env:BRIDDHI_USER } else { 'briddhi' }
$authPass     = $env:BRIDDHI_PASS
$authExpected = if ($authEnabled) {
  'Basic ' + [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes(("{0}:{1}" -f $authUser, $authPass)))
} else { $null }
if ($authEnabled) { Write-Output "Auth: enabled (user=$authUser)" } else { Write-Output "Auth: disabled (local dev mode)" }

$mime = @{
  '.html' = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.svg'  = 'image/svg+xml'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.png'  = 'image/png'
  '.gif'  = 'image/gif'
  '.pdf'  = 'application/pdf'
  '.txt'  = 'text/plain; charset=utf-8'
  '.ico'  = 'image/x-icon'
}

Write-Output "Listening on http://localhost:5173/"

while ($listener.IsListening) {
  try {
    $ctx = $listener.GetContext()

    # ---- Require basic auth on every request (only when enabled) ------
    if ($authEnabled) {
      $sent = $ctx.Request.Headers['Authorization']
      if ($sent -ne $authExpected) {
        $ctx.Response.StatusCode = 401
        $ctx.Response.Headers.Add('WWW-Authenticate', 'Basic realm="Briddhi Investor Intel"')
        $msg = [System.Text.Encoding]::UTF8.GetBytes('Authentication required')
        $ctx.Response.OutputStream.Write($msg, 0, $msg.Length)
        $ctx.Response.Close()
        continue
      }
    }

    $rawPath = $ctx.Request.Url.AbsolutePath
    $path = [System.Uri]::UnescapeDataString($rawPath)
    if ($path -eq '/') { $path = '/index.html' }

    if ($path.StartsWith('/customer/')) {
      $sub  = $path.Substring(10)
      $file = Join-Path $customer ($sub -replace '/', '\')
    } else {
      $file = Join-Path $root ($path.TrimStart('/') -replace '/', '\')
    }

    if (Test-Path -LiteralPath $file -PathType Leaf) {
      $bytes = [System.IO.File]::ReadAllBytes($file)
      $ext   = [System.IO.Path]::GetExtension($file).ToLower()
      $ct    = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' }
      $ctx.Response.ContentType   = $ct
      $ctx.Response.ContentLength64 = $bytes.Length
      # Cache static media; never cache code/markup so edits show up immediately
      $cache = if ($ext -in '.html','.js','.css','.json') { 'no-cache, no-store, must-revalidate' } else { 'public, max-age=300' }
      $ctx.Response.Headers.Add('Cache-Control', $cache)
      $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $ctx.Response.StatusCode = 404
      $msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not found: $path")
      $ctx.Response.OutputStream.Write($msg, 0, $msg.Length)
    }
    $ctx.Response.Close()
  } catch {
    # swallow per-request errors and keep listening
  }
}
