Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "Petroleum Refinery Simulation" -ForegroundColor Cyan
Write-Host "Starting Full-Stack Application..." -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan

$backendDir = Join-Path $PSScriptRoot "backend"
$frontendDir = Join-Path $PSScriptRoot "frontend"

# Start backend
Write-Host "`nStarting Django backend on http://localhost:8000..." -ForegroundColor Yellow
Start-Job -ScriptBlock {
    param($backendDir)
    Set-Location $backendDir
    & .\venv\Scripts\Activate.ps1
    python manage.py runserver
} -ArgumentList $backendDir

# Wait for backend to start
Start-Sleep -Seconds 5

# Start frontend
Write-Host "`nStarting React frontend on http://localhost:5173..." -ForegroundColor Yellow
Start-Job -ScriptBlock {
    param($frontendDir)
    Set-Location $frontendDir
    npm run dev
} -ArgumentList $frontendDir

Write-Host "`n==========================================" -ForegroundColor Cyan
Write-Host "Both servers are starting..." -ForegroundColor Cyan
Write-Host "Backend: http://localhost:8000" -ForegroundColor Green
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "`nWhen both servers are running, open your browser and go to:"
Write-Host "http://localhost:5173" -ForegroundColor Yellow
Write-Host "`nTo stop both servers, close this PowerShell window." -ForegroundColor Gray

# Open browser after delay
Start-Sleep -Seconds 3
Start-Process "http://localhost:5173"

# Keep PowerShell window open
Write-Host "`nPress Ctrl+C to stop both servers..." -ForegroundColor Gray
try {
    while ($true) {
        Start-Sleep -Seconds 1
    }
} finally {
    Get-Job | Stop-Job -PassThru | Remove-Job -Force
}
