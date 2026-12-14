@echo off
cd /d "%~dp0"
rem fecha a Sala antiga (se estiver aberta) para a nova versao subir no lugar
powershell -NoProfile -Command "Get-NetTCPConnection -LocalPort 4517 -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }"
start "Sala JARVIS" /min node server.js
timeout /t 1 >nul
set CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe
if not exist "%CHROME%" set CHROME=%LocalAppData%\Google\Chrome\Application\chrome.exe
if exist "%CHROME%" (start "" "%CHROME%" --app=http://localhost:4517) else (start "" http://localhost:4517)
