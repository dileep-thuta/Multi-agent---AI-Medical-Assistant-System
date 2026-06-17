@echo off
echo Starting Medical Agent System...
cd /d "%~dp0"
call npm run electron:dev
pause
