@echo off
cd /d "%~dp0"
if not exist invitation-dist\index.html node build.cjs
node preview.cjs
pause
