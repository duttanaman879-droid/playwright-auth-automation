@echo off
echo Starting Playwright Tests in Headed Mode...
cd /d "%~dp0"
npx playwright test --headed --workers=1
pause
