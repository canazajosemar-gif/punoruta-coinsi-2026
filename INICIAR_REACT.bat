@echo off
cd /d "%~dp0"
where npm >nul 2>&1
if errorlevel 1 (
  echo Instala Node.js LTS desde https://nodejs.org/ antes de continuar.
  pause
  exit /b 1
)
echo Instalando dependencias... requiere internet.
call npm install
if errorlevel 1 (
  echo Hubo un error en npm install. Copia el error y consulta el README.
  pause
  exit /b 1
)
echo Abre en Chrome la direccion que aparezca en la terminal.
call npm run dev
pause
