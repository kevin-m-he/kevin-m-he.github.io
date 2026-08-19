# Creates the GitHub Pages repo (if needed) and pushes this site live.
# Prerequisite, one time only:  gh auth login
#
# Usage:  .\deploy.ps1

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$gh = "C:\Program Files\GitHub CLI\gh.exe"
if (-not (Test-Path $gh)) { $gh = (Get-Command gh).Source }

& $gh auth status
if ($LASTEXITCODE -ne 0) { throw "Not logged in. Run: gh auth login" }

$owner = (& $gh api user --jq .login)
$repo  = "$owner.github.io"

$exists = $true
try { & $gh repo view "$owner/$repo" --json name | Out-Null } catch { $exists = $false }
if ($LASTEXITCODE -ne 0) { $exists = $false }

if (-not $exists) {
    Write-Host "Creating $owner/$repo ..."
    & $gh repo create $repo --public --description "Personal site - projects, writing, and resume"
}

if (-not (git remote | Select-String -Quiet '^origin$')) {
    git remote add origin "https://github.com/$owner/$repo.git"
} else {
    git remote set-url origin "https://github.com/$owner/$repo.git"
}

git push -u origin main

# Enable Pages from the main branch root (no-op if already configured).
try {
    & $gh api -X POST "repos/$owner/$repo/pages" -f "source[branch]=main" -f "source[path]=/" | Out-Null
    Write-Host "GitHub Pages enabled."
} catch {
    Write-Host "Pages already configured (or set it under Settings > Pages)."
}

Write-Host ""
Write-Host "Live shortly at: https://$repo"
