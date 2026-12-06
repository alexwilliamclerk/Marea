@echo off
rem Double-click to start the Marea skill service on its own (start-all.bat starts it with everything else).
chcp 65001 >nul
cd /d "%~dp0"
rem The Node.js that start-all.bat installs into the project (.tools\node) comes first.
set "PATH=%~dp0..\.tools\node;%PATH%"
echo ============================================
echo  Marea skill  →  http://localhost:8100
echo  接口文档: http://localhost:8100/
echo  按 Ctrl+C 停止服务
echo ============================================
node server.js
pause
