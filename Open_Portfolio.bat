@echo off
cd /d "%~dp0"
start "" /min cmd /c "python -m http.server 3000"
timeout /t 1 /nobreak >nul
start "" "http://localhost:3000/"
