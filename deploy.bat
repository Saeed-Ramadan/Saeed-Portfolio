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
git commit -m "Design pass 2: calmer palette, compact experience and skills, framed project shots, dark default"
git push origin main
echo.
echo === Done. Vercel will deploy automatically in 1-2 minutes ===
pause
