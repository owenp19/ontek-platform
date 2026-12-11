<#
  scripts/deploy-hostinger.ps1
  Safe SSH/SFTP deploy for ONTEK (Hostinger).
  - Requires local config .deploy.local.ps1 (NOT committed) or env vars.
  - Never prints secrets. Never uses rsync --delete. Creates remote backup before upload.
  - Deploys dist/ (frontend build) to remote public_html. Does NOT touch .env or unrelated files.
#>
[CmdletBinding()]
param(
  [switch]$SkipChecks,
  [switch]$SkipE2E,
  [switch]$DryRun
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

# Load local config if present
$localCfg = Join-Path $root '.deploy.local.ps1'
if (Test-Path $localCfg) { . $localCfg }

$sshHost = $env:HOSTINGER_SSH_HOST
$sshPort = if ($env:HOSTINGER_SSH_PORT) { $env:HOSTINGER_SSH_PORT } else { '65002' }
$sshUser = $env:HOSTINGER_SSH_USER
$sshKey  = $env:HOSTINGER_SSH_KEY
$remotePath = $env:HOSTINGER_REMOTE_PATH  # e.g. domains/<domain>/public_html
$backupDir  = if ($env:HOSTINGER_BACKUP_DIR) { $env:HOSTINGER_BACKUP_DIR } else { 'backups/ontek' }

foreach ($v in @('HOSTINGER_SSH_HOST','HOSTINGER_SSH_USER','HOSTINGER_SSH_KEY','HOSTINGER_REMOTE_PATH')) {
  if (-not (Get-Item -Path "env:$v" -ErrorAction SilentlyContinue).Value) { throw "Missing required config: $v (set in .deploy.local.ps1 or env). Aborting." }
}
if (-not (Test-Path $sshKey)) { throw "SSH key not found at configured path. Aborting." }
if ($remotePath -match '(^/|\.{2}|^\s*$)') { throw "Refusing unsafe remote path. Use a relative path like domains/<domain>/public_html." }

$sshTarget = "$sshUser@$sshHost"
$sshOpts = @('-i', $sshKey, '-p', $sshPort, '-o', 'BatchMode=yes', '-o', 'StrictHostKeyChecking=accept-new', '-o', 'ConnectTimeout=20')
$scpOpts = @('-i', $sshKey, '-P', $sshPort, '-o', 'BatchMode=yes', '-o', 'StrictHostKeyChecking=accept-new', '-o', 'ConnectTimeout=20')

function Invoke-Ssh([string]$cmd) {
  & ssh @sshOpts $sshTarget $cmd
  if ($LASTEXITCODE -ne 0) { throw "SSH command failed (exit $LASTEXITCODE)" }
}

Write-Host "==> ONTEK deploy (target: $sshHost, path: $remotePath)" -ForegroundColor Cyan
Write-Host "    (credentials not printed)" -ForegroundColor DarkGray

# 1) Checks
if (-not $SkipChecks) {
  $checkArgs = @('-NoProfile','-ExecutionPolicy','Bypass','-File',(Join-Path $root 'scripts/deploy-check.ps1'))
  if ($SkipE2E) { $checkArgs += '-SkipE2E' }
  & powershell @checkArgs
  if ($LASTEXITCODE -ne 0) { throw "deploy-check failed. Deploy aborted." }
} else {
  Write-Host "==> Checks SKIPPED (-SkipChecks)" -ForegroundColor Yellow
}

# 2) Verify dist
$dist = Join-Path $root 'dist'
if (-not (Test-Path (Join-Path $dist 'index.html'))) { throw "dist/index.html missing. Run build first." }
if (-not (Test-Path (Join-Path $dist 'pages/servicios/index.html'))) { throw "dist/pages missing. Build incomplete." }

# 3) Verify remote path exists and looks like ONTEK
Write-Host "==> Verifying remote target" -ForegroundColor Cyan
$remoteList = & ssh @sshOpts $sshTarget "ls '$remotePath' 2>/dev/null | head -n 20"
if ($LASTEXITCODE -ne 0) { throw "Remote path not accessible: $remotePath" }
$remoteText = ($remoteList -join "`n")
if ($remoteText -notmatch 'index\.html') { throw "Remote path does not look like ONTEK web root (no index.html). Aborting." }
if ($remoteText -match 'DO_NOT_UPLOAD_HERE') { throw "Remote path contains DO_NOT_UPLOAD_HERE. Wrong directory. Aborting." }
Write-Host "    Remote looks OK (index.html present)." -ForegroundColor DarkGray

# 4) Remote backup (outside public_html)
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$backupFile = "$backupDir/ontek-public_html-$stamp.tar.gz"
Write-Host "==> Creating remote backup: $backupFile" -ForegroundColor Cyan
if (-not $DryRun) {
  Invoke-Ssh "mkdir -p '$backupDir' && tar -czf '$backupFile' -C '$remotePath' . && echo BACKUP_OK:$backupFile"
} else { Write-Host "    [dry-run] backup skipped" -ForegroundColor Yellow }

# 5) Upload dist via scp to temp then extract (atomic-ish, no delete)
$tmp = "tmp/ontek-deploy-$stamp"
$archive = Join-Path $env:TEMP "ontek-dist-$stamp.tar.gz"
Write-Host "==> Packing dist" -ForegroundColor Cyan
tar -czf $archive -C $dist .
if ($LASTEXITCODE -ne 0) { throw "Failed to pack dist." }

Write-Host "==> Uploading package" -ForegroundColor Cyan
if (-not $DryRun) {
  Invoke-Ssh "mkdir -p '$tmp'"
  & scp @scpOpts $archive "${sshTarget}:$tmp/dist.tar.gz"
  if ($LASTEXITCODE -ne 0) { throw "SCP upload failed." }
  # Extract over existing (no delete) — safe for additive deploy; removes stale handled manually
  Write-Host "==> Extracting on server" -ForegroundColor Cyan
  Invoke-Ssh "tar -xzf '$tmp/dist.tar.gz' -C '$remotePath' && rm -rf '$tmp' && echo DEPLOY_OK"
} else {
  Write-Host "    [dry-run] upload/extract skipped" -ForegroundColor Yellow
}

Remove-Item $archive -Force -ErrorAction SilentlyContinue
Write-Host "==> Deploy finished. Backup: $backupFile" -ForegroundColor Green
Write-Host "    Verify: https:// (production domain) pages load, assets ok, /api/ai/chat.php responds." -ForegroundColor DarkGray
