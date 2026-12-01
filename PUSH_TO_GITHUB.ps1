$ErrorActionPreference = 'Stop'

Write-Host 'POP INDEX — pushing V1 to GitHub...' -ForegroundColor Cyan

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  throw 'Git is not installed or not available in PATH.'
}

if (-not (Test-Path '.git')) {
  git init -b main
}

git config user.name 'Yann095'
git config user.email 'noreply@github.com'

$remote = git remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0) {
  git remote add origin https://github.com/Yann095/pop-index.git
} elseif ($remote -ne 'https://github.com/Yann095/pop-index.git') {
  git remote set-url origin https://github.com/Yann095/pop-index.git
}

git fetch origin main
if ($LASTEXITCODE -eq 0) {
  git reset origin/main
}

git add -A
$status = git status --porcelain
if ($status) {
  git commit -m 'feat: POP INDEX V1 brand and production baseline'
} else {
  Write-Host 'No local changes to commit.' -ForegroundColor Yellow
}

git branch -M main
git push -u origin main

Write-Host 'Done — https://github.com/Yann095/pop-index' -ForegroundColor Green
