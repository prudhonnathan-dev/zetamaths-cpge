@echo off
chcp 65001 >nul
title Zetamaths
cd /d "%~dp0"

where node >nul 2>nul
if %errorlevel%==0 (
  echo Lancement de l'application Zetamaths...
  node server.js
  exit /b 0
)

set "HTML_PATH=%~dp0index.html"
set "HTML_URL=file:///%HTML_PATH:\=/%"

if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" (
  start "" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" --app="%HTML_URL%"
  exit /b 0
)
if exist "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" (
  start "" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" --app="%HTML_URL%"
  exit /b 0
)
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" (
  start "" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" --app="%HTML_URL%"
  exit /b 0
)
if exist "%LocalAppData%\Google\Chrome\Application\chrome.exe" (
  start "" "%LocalAppData%\Google\Chrome\Application\chrome.exe" --app="%HTML_URL%"
  exit /b 0
)

start "" "%HTML_PATH%"
