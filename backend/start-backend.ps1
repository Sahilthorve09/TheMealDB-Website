Write-Host "Starting TheMealDB Explorer Backend..." -ForegroundColor Green
Set-Location $PSScriptRoot

# Try to use Maven Wrapper first (doesn't require Maven installation)
if (Test-Path "mvnw.cmd") {
    Write-Host "Using Maven Wrapper (no installation required)..." -ForegroundColor Green
    .\mvnw.cmd spring-boot:run
} elseif (Get-Command mvn -ErrorAction SilentlyContinue) {
    Write-Host "Found Maven at: $((Get-Command mvn).Source)" -ForegroundColor Cyan
    mvn spring-boot:run
} else {
    Write-Host "Maven not found. Using Maven Wrapper..." -ForegroundColor Yellow
    if (Test-Path "mvnw.cmd") {
        .\mvnw.cmd spring-boot:run
    } else {
        Write-Host "Error: Maven Wrapper not found. Please ensure you're in the backend directory." -ForegroundColor Red
        pause
    }
}

