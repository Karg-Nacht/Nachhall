@echo off
setlocal
title Nachhall
cd /d "%~dp0" || exit /b 1

where node.exe >nul 2>&1
if errorlevel 1 goto missing_node
where npm.cmd >nul 2>&1
if errorlevel 1 goto missing_node

if not exist "node_modules\.bin\vite.cmd" (
    echo Installing Nachhall dependencies...
    call npm.cmd ci
    if errorlevel 1 goto failed
)

echo Keep this window open while reading. Press Ctrl+C to stop.
call npm.cmd run dev -- --open
if errorlevel 1 goto failed
exit /b 0

:missing_node
echo Install Node.js 20.19+ or 22.12+ with npm, then run Start.bat again.
pause
exit /b 1

:failed
echo Nachhall could not start. See the error above.
pause
exit /b 1
