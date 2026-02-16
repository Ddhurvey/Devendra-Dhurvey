# Deploy Firebase Security Rules Script
# Run this in PowerShell to deploy firestore.rules

Write-Host "🔐 Deploying Firebase Security Rules..." -ForegroundColor Cyan
Write-Host ""

# Check if Firebase CLI is installed
$firebaseCmd = Get-Command firebase -ErrorAction SilentlyContinue
if (-not $firebaseCmd) {
    Write-Host "❌ Firebase CLI not found!" -ForegroundColor Red
    Write-Host "Install it with: npm install -g firebase-tools" -ForegroundColor Yellow
    Write-Host "Then run: firebase login" -ForegroundColor Yellow
    exit 1
}

# Deploy rules
Write-Host "📤 Deploying firestore.rules to Firebase..." -ForegroundColor Yellow
firebase deploy --only firestore:rules

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Rules deployed successfully!" -ForegroundColor Green
    Write-Host "🔄 Refresh your admin dashboard (Ctrl+R) to see data" -ForegroundColor Cyan
} else {
    Write-Host ""
    Write-Host "❌ Deployment failed!" -ForegroundColor Red
    Write-Host "Try deploying manually via Firebase Console instead" -ForegroundColor Yellow
}
