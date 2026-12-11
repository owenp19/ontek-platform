<#
  scripts/deploy-check.ps1
  Pre-deploy gate for ONTEK. Fails fast. No secrets printed.
#>
[CmdletBinding()]
param([switch]$SkipE2E)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

function Run($name, $cmd) {
  Write-Host "==> $name" -ForegroundColor Cyan
  & powershell -NoProfile -Command $cmd
  if ($LASTEXITCODE -ne 0) { throw "FAILED: $name (exit $LASTEXITCODE)" }
}

# Secret scan (tracked/staged content patterns; excludes this script and docs examples)
Write-Host "==> Secret scan (quick)" -ForegroundColor Cyan
$bad = git grep -nE "(AI_API_KEY\s*=\s*['""][^'""]+|BEGIN (RSA|OPENSSH) PRIVATE KEY|password\s*=\s*['""][^'""]+)" -- ':!*.md' ':!scripts/deploy-*.ps1' ':!.deploy.local.ps1.example' 2>$null
if ($LASTEXITCODE -eq 0 -and $bad) { $bad | ForEach-Object { Write-Host $_ }; throw "FAILED: possible secret in tracked files" }

Run "pnpm install --frozen-lockfile" "pnpm install --frozen-lockfile"
Run "lint" "pnpm run lint"
Run "build" "pnpm run build"
if (-not $SkipE2E) { Run "test:e2e" "pnpm run test:e2e" } else { Write-Host "==> test:e2e SKIPPED (-SkipE2E)" -ForegroundColor Yellow }

Write-Host "DEPLOY CHECK OK" -ForegroundColor Green
