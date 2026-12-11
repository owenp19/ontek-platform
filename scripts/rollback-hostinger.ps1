<#
  scripts/rollback-hostinger.ps1
  Restores a previous public_html backup on Hostinger.
  NO automatic deletion. Requires explicit -BackupFile.
#>
[CmdletBinding()]
param(
  [string]$BackupFile,
  [switch]$List
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

$localCfg = Join-Path $root '.deploy.local.ps1'
if (Test-Path $localCfg) { . $localCfg }

$sshHost = $env:HOSTINGER_SSH_HOST
$sshPort = if ($env:HOSTINGER_SSH_PORT) { $env:HOSTINGER_SSH_PORT } else { '65002' }
$sshUser = $env:HOSTINGER_SSH_USER
$sshKey  = $env:HOSTINGER_SSH_KEY
$remotePath = $env:HOSTINGER_REMOTE_PATH
$backupDir  = if ($env:HOSTINGER_BACKUP_DIR) { $env:HOSTINGER_BACKUP_DIR } else { 'backups/ontek' }

foreach ($v in @('HOSTINGER_SSH_HOST','HOSTINGER_SSH_USER','HOSTINGER_SSH_KEY','HOSTINGER_REMOTE_PATH')) {
  if (-not (Get-Item -Path "env:$v" -ErrorAction SilentlyContinue).Value) { throw "Missing required config: $v" }
}
if (-not (Test-Path $sshKey)) { throw "SSH key not found at configured path." }
if ($remotePath -match '(^/|\.{2}|^\s*$)') { throw "Refusing unsafe remote path." }

$sshTarget = "$sshUser@$sshHost"
$sshOpts = @('-i', $sshKey, '-p', $sshPort, '-o', 'BatchMode=yes', '-o', 'StrictHostKeyChecking=accept-new', '-o', 'ConnectTimeout=20')

function Invoke-Ssh([string]$cmd) {
  & ssh @sshOpts $sshTarget $cmd
  if ($LASTEXITCODE -ne 0) { throw "SSH command failed (exit $LASTEXITCODE)" }
}

if ($List -or -not $BackupFile) {
  Write-Host "==> Available backups ($backupDir)" -ForegroundColor Cyan
  & ssh @sshOpts $sshTarget "ls -1t '$backupDir' 2>/dev/null | head -n 20"
  if (-not $BackupFile) { Write-Host "Usage: scripts/rollback-hostinger.ps1 -BackupFile <file.tar.gz>" -ForegroundColor Yellow; exit 0 }
}

# Safety: backup current state before rollback
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$pre = "$backupDir/ontek-pre-rollback-$stamp.tar.gz"
Write-Host "==> Backing up current state before rollback: $pre" -ForegroundColor Cyan
Invoke-Ssh "mkdir -p '$backupDir' && tar -czf '$pre' -C '$remotePath' . && echo PRE_ROLLBACK_BACKUP_OK"

Write-Host "==> Restoring $BackupFile into $remotePath" -ForegroundColor Yellow
Invoke-Ssh "test -f '$BackupFile' && rm -rf '$remotePath'/* && tar -xzf '$BackupFile' -C '$remotePath' && echo ROLLBACK_OK"
Write-Host "==> Rollback complete. Pre-rollback backup: $pre" -ForegroundColor Green
