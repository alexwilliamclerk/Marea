@echo off
rem Backend only, for development: the first run builds .venv and installs the packages, then
rem uvicorn serves on port 8000 and reloads on changes under app\. start-all.bat starts everything.
rem Messages are English first, then Chinese: English Windows 10 consoles show Chinese as boxes.
chcp 65001 >nul
setlocal
cd /d "%~dp0"
rem A PYTHONHOME or PYTHONPATH set for another Python breaks the venv: ignore them here.
set "PYTHONHOME="
set "PYTHONPATH="
rem 项目自带的 Python（start-all.bat 下载到 ..\.tools\python）优先
set "PATH=%~dp0..\.tools\python;%~dp0..\.tools\python\Scripts;%PATH%"

rem 虚拟环境坏了（比如整个文件夹挪过位置）就重建。python 崩溃时的退出码是负数，也算坏。
if exist .venv\Scripts\python.exe (
  .venv\Scripts\python -c "pass" >nul 2>nul
  if errorlevel 1 rmdir /s /q .venv
  if not errorlevel 0 rmdir /s /q .venv
)
if exist .venv\Scripts\python.exe goto venv_ok
call :pyok
if errorlevel 1 goto no_python
echo First run: creating the virtual environment... / 第一次运行：创建虚拟环境……
rem "call": a python that is a .bat shim (pyenv-win) would otherwise never hand control back.
call python -m venv .venv
if errorlevel 1 goto venv_nopip
if not errorlevel 0 goto venv_nopip

:venv_ok
rem The venv must have pip: a venv whose creation was cut short runs but has no pip (see start-all.bat).
rem 虚拟环境里必须有 pip：建 venv 被中断时会留下没有 pip 的 .venv（详见 start-all.bat）
call :pipok
if not errorlevel 1 goto pip_ok
echo pip is missing from .venv - restoring it... / .venv 里没有 pip，正在修复……
.venv\Scripts\python -m ensurepip --upgrade --default-pip >nul 2>nul
call :pipok
if not errorlevel 1 goto pip_ok
:venv_rebuild
rem Rebuilding needs a usable Python on PATH, the same check as the first run.
call :pyok
if errorlevel 1 goto no_python
echo Rebuilding the virtual environment... / 重新创建虚拟环境……
rmdir /s /q .venv 2>nul
call python -m venv .venv >nul 2>nul
call :pipok
if not errorlevel 1 goto pip_ok
:venv_nopip
echo This Python cannot add pip by itself - downloading pip... / 这个 Python 自己装不了 pip，正在下载 pip……
rmdir /s /q .venv 2>nul
call python -m venv --without-pip .venv
if errorlevel 1 goto venv_failed
if not errorlevel 0 goto venv_failed
call :sysproxy
powershell -NoProfile -ExecutionPolicy Bypass -File ..\scripts\get-pip.ps1 -Python "%CD%\.venv\Scripts\python.exe"
call :pipok
if not errorlevel 1 goto pip_ok
:pip_failed
echo Could not set up pip in backend\.venv - check your network and try again. / .venv 的 pip 装不上，请检查网络后重试。
echo If it keeps failing, install Python 3.12 from python.org, delete the backend\.venv folder and try again. / 如果一直失败，请从 python.org 安装 Python 3.12，删掉 backend\.venv 文件夹再试。
goto venv_giveup
:venv_failed
echo Could not create the virtual environment in backend\.venv - a file there may be in use. / 创建虚拟环境失败，backend\.venv 里可能有文件被占用。
echo Close other Marea and Python windows or pause your antivirus, delete the backend\.venv folder and try again. / 请关掉其他 Marea 和 Python 窗口，或暂停杀毒软件，删掉 backend\.venv 文件夹再试。
:venv_giveup
call :proxyoff
rmdir /s /q .venv 2>nul
pause
exit /b 1
:no_python
echo No usable Python 3.9+ found - the Microsoft Store Python cannot create the venv here. / 没找到可用的 Python 3.9+，微软商店版 Python 在这里建不了虚拟环境。
echo Install Python 3.9+ from python.org, or run start-all.bat in the project folder once - it downloads Python into .tools. / 请从 python.org 安装 Python 3.9+，或者先运行一次项目根目录的 start-all.bat，它会把 Python 下载到 .tools。
pause
exit /b 1

:pip_ok
rem 上次没装完或者 requirements.txt 更新了：和上次装好时留下的副本不一样就再装一遍（start-all.bat 用同一个副本）
fc /b requirements.txt .venv\marea-req.txt >nul 2>nul
if not errorlevel 1 goto deps_ok
echo Installing backend packages - needs internet, a few minutes... / 正在安装后端依赖（需要联网，约几分钟）……
call :fixpip
rem A pip upgrade cut short can leave pip uninstalled: put the bundled copy back, and if even that
rem does not help, rebuild the venv once.
call :pipok
if not errorlevel 1 goto pip_still_ok
.venv\Scripts\python -m ensurepip --upgrade --default-pip >nul 2>nul
call :pipok
if not errorlevel 1 goto pip_still_ok
if defined MAREA_REBUILT goto pip_failed
set "MAREA_REBUILT=1"
goto venv_rebuild
:pip_still_ok
.venv\Scripts\python -m pip install --timeout 30 --retries 1 -r requirements.txt
if errorlevel 1 .venv\Scripts\python -m pip install --timeout 30 -i https://pypi.tuna.tsinghua.edu.cn/simple -r requirements.txt
if not errorlevel 1 goto deps_installed
call :proxyoff
echo Installing backend packages failed - check your network and try again. / 安装后端依赖失败，请检查网络后重试。
echo If it keeps failing, delete the backend\.venv folder and try again. / 如果一直失败，删掉 backend\.venv 文件夹再试。
pause
exit /b 1
:deps_installed
copy /y requirements.txt .venv\marea-req.txt >nul
:deps_ok
rem The proxy set for pip must not reach the server (see :proxyoff). / 给 pip 设的代理不能带进后端。
call :proxyoff

echo.
echo Backend / 后端:       http://127.0.0.1:8000
echo API docs / 接口文档: http://127.0.0.1:8000/docs
echo Press Ctrl+C to stop. / 按 Ctrl+C 停止。
echo.
start "" http://127.0.0.1:8000/docs
.venv\Scripts\python -m uvicorn app.main:app --reload --reload-dir app --port 8000 --no-access-log --no-use-colors
pause
exit /b 0

:pyok
rem 能用的 Python 3.9+ 返回 0。微软商店版不算：它在 AppData 下建的 venv 会被重定向到别处，cmd 看不到。
call python -c "import sys; sys.exit(0 if sys.version_info >= (3, 9) and 'WindowsApps' not in sys.prefix else 1)" >nul 2>nul
if errorlevel 1 exit /b 1
if not errorlevel 0 exit /b 1
exit /b 0

:pipok
rem .venv 里的 pip 能用返回 0（崩溃时的负数退出码也算不能用）
.venv\Scripts\python -m pip --version >nul 2>nul
if errorlevel 1 exit /b 1
if not errorlevel 0 exit /b 1
exit /b 0

:fixpip
rem On machines with a system proxy set in the Windows registry, the pip bundled
rem in a fresh venv fails with "check_hostname requires server_hostname" or
rem SSLEOFError. Upgrading pip alone does not help: an explicit http:// proxy
rem does. Try plainly first; on failure take the registry proxy (:sysproxy) and retry.
echo Updating pip first... / 先升级 pip……
.venv\Scripts\python -m pip install -U pip --timeout 15 --retries 1 >nul 2>nul
if not errorlevel 1 exit /b 0
call :sysproxy
if not defined MAREA_PROXY exit /b 0
.venv\Scripts\python -m pip install -U pip --timeout 15 --retries 1 >nul 2>nul
exit /b 0

:sysproxy
rem Hands pip the Windows system proxy as http://host:port and sets MAREA_PROXY for :proxyoff.
rem A proxy the user set already (HTTP_PROXY / HTTPS_PROXY) is left alone.
if defined HTTPS_PROXY exit /b 0
if defined HTTP_PROXY exit /b 0
rem A switched-off system proxy, ProxyEnable 0, often leaves a dead ProxyServer behind: skip it.
set "SYS_PROXY_ON="
for /f "tokens=3" %%e in ('reg query "HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings" /v ProxyEnable 2^>nul ^| findstr REG_DWORD') do set "SYS_PROXY_ON=%%e"
if not "%SYS_PROXY_ON%"=="0x1" exit /b 0
set "SYS_PROXY="
for /f "tokens=3" %%p in ('reg query "HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings" /v ProxyServer 2^>nul ^| findstr REG_SZ') do set "SYS_PROXY=%%p"
if "%SYS_PROXY%"=="" exit /b 0
rem Note: the rare per-protocol form (http=...;https=...) is not handled; set HTTP_PROXY manually then.
echo Using the system proxy %SYS_PROXY% for pip... / 检测到系统代理 %SYS_PROXY%，pip 改走它……
set "HTTP_PROXY=http://%SYS_PROXY%"
set "HTTPS_PROXY=http://%SYS_PROXY%"
set "MAREA_PROXY=1"
exit /b 0

:proxyoff
rem The proxy :sysproxy set is for pip only: with HTTP_PROXY set, Python would send even 127.0.0.1
rem calls (backend to skill) through the proxy.
if not defined MAREA_PROXY exit /b 0
set "HTTP_PROXY="
set "HTTPS_PROXY="
set "MAREA_PROXY="
exit /b 0
