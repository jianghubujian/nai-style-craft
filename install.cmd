# Windows 双击安装：装到 %USERPROFILE%\.dsh\skills\nai-style-craft
@echo off
setlocal
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0install.ps1" %*
if errorlevel 1 (
  echo.
  echo 安装失败，请看上面的报错。
  pause
  exit /b 1
)
echo.
pause
