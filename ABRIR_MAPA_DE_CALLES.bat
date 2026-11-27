@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Necesitas instalar Node.js LTS desde https://nodejs.org/
  pause
  exit /b 1
)
start "PunoRuta - Servidor Local" cmd /k "node server-local.mjs"
timeout /t 2 >nul
start "" "http://localhost:8788/demo-offline.html"
echo Se abrio PunoRuta en tu navegador.
echo Presiona el boton 'Mapa de calles' para ver el trazado vial.
pause
