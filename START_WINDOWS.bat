@echo off
cd /d "%~dp0"
call npm install
if errorlevel 1 goto :error
call npm run dev
pause
exit /b 0
:error
echo npm install failed. You can still use PREVIEW_NO_INSTALL.bat to preview the bundled static website.
pause
exit /b 1
