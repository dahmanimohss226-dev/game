@echo off
if exist "%~dp0..\tmp\" (
  set "TEMP=%~dp0..\tmp"
  set "TMP=%~dp0..\tmp"
)
cd /d "%~dp0"
call npm.cmd run dev
pause
