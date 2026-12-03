@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo === Building portfolio (npm run build) ===
call npm run build
if errorlevel 1 (
  echo.
  echo BUILD FAILED - nothing was pushed. Send Claude a screenshot of the error above.
  pause
  exit /b 1
)
echo.
echo === Build OK. Committing and pushing to GitHub ===
git add -A
git commit -m "Portfolio refresh: WebP images, updated experience and skills, AI section, show-more projects, mobile polish, new CVs"
git push origin main
echo.
echo === Done. Vercel will deploy automatically in 1-2 minutes ===
pause
