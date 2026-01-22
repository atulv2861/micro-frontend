# PowerShell script to start all micro-frontend applications
# Run this script from the root directory

Write-Host "Starting Micro-Frontend Demo Applications..." -ForegroundColor Green
Write-Host ""

# Start Container
Write-Host "Starting Container (Port 2000)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd container; npm run dev"

Start-Sleep -Seconds 3

# Start App-A
Write-Host "Starting App-A (Port 3000)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd app-a; npm run dev"

Start-Sleep -Seconds 3

# Start App-B
Write-Host "Starting App-B (Port 4000)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd app-b; npm run dev"

Start-Sleep -Seconds 3

# Start App-C
Write-Host "Starting App-C (Port 5000)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd app-c; npm run dev"

Start-Sleep -Seconds 3

Write-Host ""
Write-Host "All applications are starting!" -ForegroundColor Green
Write-Host "Container: http://localhost:2000" -ForegroundColor Cyan
Write-Host "App-A: http://localhost:3000" -ForegroundColor Cyan
Write-Host "App-B: http://localhost:4000" -ForegroundColor Cyan
Write-Host "App-C: http://localhost:5000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Wait for all applications to finish building, then visit http://localhost:2000" -ForegroundColor Yellow
