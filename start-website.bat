@echo off
title Okyaku Marketing Website
setlocal EnableDelayedExpansion

:: Enable ANSI escape codes
for /F "tokens=1,2 delims=#" %%a in ('"prompt #$H#$E# & echo on & for %%b in (1) do rem"') do (
  set "ESC=%%b"
)

echo.
echo  %ESC%[91m██████╗%ESC%[0m ██╗  ██╗██╗   ██╗ █████╗ ██╗  ██╗██╗   ██╗
echo %ESC%[91m██╔═══██╗%ESC%[0m██║ ██╔╝╚██╗ ██╔╝██╔══██╗██║ ██╔╝██║   ██║
echo %ESC%[91m██║   ██║%ESC%[0m█████╔╝  ╚████╔╝ ███████║█████╔╝ ██║   ██║
echo %ESC%[91m██║   ██║%ESC%[0m██╔═██╗   ╚██╔╝  ██╔══██║██╔═██╗ ██║   ██║
echo %ESC%[91m╚██████╔╝%ESC%[0m██║  ██╗   ██║   ██║  ██║██║  ██╗╚██████╔╝
echo  %ESC%[91m╚═════╝%ESC%[0m ╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝
echo.
echo  %ESC%[91mPay Once.%ESC%[0m Own Forever. No Subscriptions.
echo.
echo %ESC%[90m══════════════════════════════════════════════════════%ESC%[0m
echo.

cd /d "%~dp0website"

:: Check if node_modules exists
if not exist "node_modules\" (
    echo %ESC%[93m[*] Installing dependencies...%ESC%[0m
    echo.
    npm install
    echo.
)

echo %ESC%[92m[*] Starting dev server...%ESC%[0m
echo.
echo     %ESC%[96mLocal:   http://localhost:5174/%ESC%[0m
echo.
echo     Press Ctrl+C to stop the server
echo.
echo %ESC%[90m══════════════════════════════════════════════════════%ESC%[0m
echo.

npm run dev -- --port 5174
