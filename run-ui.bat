@echo off
echo Launching Playwright Interactive UI Mode...
cd /d "%~dp0"
npx playwright test --ui
pause
