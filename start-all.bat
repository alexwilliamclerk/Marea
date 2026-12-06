@echo off
rem Starts all of Marea: skill (8100), backend (8000), frontend (5173), one window each.
rem First run fetches what is missing (Python 3.9+, Node.js 18+ into .tools\), then builds the
rem backend venv and installs its packages. No admin rights; delete .tools\ and backend\.venv\ to undo.
rem Settings are in config.env. Close a window to stop that service.
rem Messages are English first, then Chinese: English Windows 10 consoles show Chinese as boxes.
chcp 65001 >nul
setlocal
cd /d "%~dp0"
for /f "usebackq eol=# tokens=1,* delims==" %%a in ("config.env") do set "%%a=%%b"
set "PIP_MIRROR=https://pypi.tuna.tsinghua.edu.cn/simple"
rem A PYTHONHOME or PYTHONPATH set for another Python breaks the venv: ignore them here.
set "PYTHONHOME="
set "PYTHONPATH="
rem 项目自带的 Python、Node.js 优先
set "PATH=%CD%\.tools\python;%CD%\.tools\python\Scripts;%CD%\.tools\node;%PATH%"
set "RUNPS=powershell -NoProfile -ExecutionPolicy Bypass -File"
rem 下面的提示都不放在括号块里，用 goto 分支：块里英文的右括号会提前结束整个块。

rem ── 1. Python 3.9+（微软商店版不算，见 :pyok）──
call :pyok
if not errorlevel 1 goto python_ok
echo [python]  First run: no usable Python 3.9+ found, downloading one into .tools... / 第一次运行：没找到可用的 Python 3.9+，自动下载……
%RUNPS% scripts\install-python.ps1
call :pyok
if not errorlevel 1 goto python_ok
echo [python]  Could not set up Python - check the network and open Marea again. / 准备 Python 失败，请检查网络后重新打开 Marea。
pause
exit /b 1
:python_ok

rem ── 2. skill 服务：Node.js 18+ ──
call :nodeok
if not errorlevel 1 goto node_ok
echo [skill]   First run: Node.js 18+ not found, downloading it into .tools... / 第一次运行：没找到 Node.js 18+，自动下载……
%RUNPS% scripts\install-node.ps1
:node_ok
call :busy %SKILL_PORT%
if errorlevel 1 goto skill_start
call :ismarea "http://127.0.0.1:%SKILL_PORT%/healthz" "marea-skill"
if errorlevel 1 goto skill_taken
echo [skill]   Port %SKILL_PORT% already runs Marea's skill service - using it. / 端口 %SKILL_PORT% 已经有 Marea 的 skill 服务在运行，直接使用它。
goto skill_done
:skill_taken
echo.
echo [skill]   Port %SKILL_PORT% is used by another program, not by Marea. / 端口 %SKILL_PORT% 被别的程序占用，不是 Marea。
echo           Close that program and open Marea again, or set SKILL_PORT in config.env to a free port / 请关掉它再打开 Marea，或者把 config.env 里的 SKILL_PORT 改成空闲端口，
echo           and use the same port in AGENT_URL in config.env. / 并把 config.env 里 AGENT_URL 的端口改成一样的。
echo           If an older Marea window is still open, close it first. / 如果还开着以前的 Marea 窗口，先把它关掉。
pause
exit /b 1
:skill_start
call :nodeok
if not errorlevel 1 goto skill_run
echo [skill]   No Node.js - skipping the skill service; the backend uses built-in sample answers. / 没有 Node.js，跳过 skill 服务，后端改用内置示例回答。
set "AGENT_MODE=mock"
goto skill_done
:skill_run
start "Marea skill :%SKILL_PORT%" cmd /k "cd /d skill && set PORT=%SKILL_PORT%&& node server.js"
:skill_done

rem ── 3. 后端 ──
call :busy %BACKEND_PORT%
if errorlevel 1 goto backend_setup
call :ismarea "http://127.0.0.1:%BACKEND_PORT%/health" "marea-backend"
if errorlevel 1 goto backend_taken
echo [backend] Port %BACKEND_PORT% already runs Marea's backend - using it. / 端口 %BACKEND_PORT% 已经有 Marea 后端在运行，直接使用它。
goto backend_done
:backend_taken
echo.
echo [backend] Port %BACKEND_PORT% is used by another program, not by Marea. / 端口 %BACKEND_PORT% 被别的程序占用，不是 Marea。
echo           Close that program and open Marea again, or set BACKEND_PORT in config.env to a free port / 请关掉它再打开 Marea，或者把 config.env 里的 BACKEND_PORT 改成空闲端口，
echo           and use the same port in apiBase in frontend\js\config.js. / 并把 frontend\js\config.js 里 apiBase 的端口改成一样的。
echo           If an older Marea window is still open, close it first. / 如果还开着以前的 Marea 窗口，先把它关掉。
pause
exit /b 1

:backend_setup
rem 虚拟环境坏了（比如整个文件夹挪过位置）就重建。python 崩溃时的退出码是负数，也算坏。
if exist backend\.venv\Scripts\python.exe (
  backend\.venv\Scripts\python -c "pass" >nul 2>nul
  if errorlevel 1 rmdir /s /q backend\.venv
  if not errorlevel 0 rmdir /s /q backend\.venv
)
if exist backend\.venv\Scripts\python.exe goto venv_ok
echo [backend] First run: creating the Python virtual environment... / 第一次运行：创建虚拟环境……
rem "call": a python that is a .bat shim (pyenv-win) would otherwise never hand control back.
call python -m venv backend\.venv
if errorlevel 1 goto venv_nopip
if not errorlevel 0 goto venv_nopip
:venv_ok
rem The venv must have pip. Creating it copies pip in last, so a window closed at that moment, or a
rem reinstall that ended this folder's Python, leaves a .venv whose python.exe runs but has no pip.
rem 虚拟环境里必须有 pip：建 venv 时最后一步才装 pip，那时窗口被关掉、或者重新安装时进程被结束，
rem 会留下一个 python.exe 能用、却没有 pip 的 .venv，之后每次启动都装不上依赖。
call :pipok
if not errorlevel 1 goto pip_ok
echo [backend] pip is missing from backend\.venv - restoring it... / backend\.venv 里没有 pip，正在修复……
backend\.venv\Scripts\python -m ensurepip --upgrade --default-pip >nul 2>nul
call :pipok
if not errorlevel 1 goto pip_ok
:venv_rebuild
echo [backend] Rebuilding the virtual environment... / 重新创建虚拟环境……
rmdir /s /q backend\.venv 2>nul
call python -m venv backend\.venv >nul 2>nul
call :pipok
if not errorlevel 1 goto pip_ok
:venv_nopip
rem This Python cannot put pip into a venv by itself (no ensurepip, or it was blocked): make the venv
rem without pip and fetch pip from PyPA (bootstrap.pypa.io), through the system proxy if one is on.
rem 这个 Python 自己装不了 pip（没有 ensurepip 或被拦截）：先建不带 pip 的 venv，再从 PyPA 下载 pip。
echo [backend] This Python cannot add pip by itself - downloading pip... / 这个 Python 自己装不了 pip，正在下载 pip……
rmdir /s /q backend\.venv 2>nul
call python -m venv --without-pip backend\.venv
if errorlevel 1 goto venv_failed
if not errorlevel 0 goto venv_failed
call :sysproxy
%RUNPS% scripts\get-pip.ps1 -Python "%CD%\backend\.venv\Scripts\python.exe"
call :pipok
if not errorlevel 1 goto pip_ok
:pip_failed
echo [backend] Could not set up pip for the backend - check the network and open Marea again. / 后端的 pip 装不上，请检查网络后重新打开 Marea。
echo           If it keeps failing, install Python 3.12 from python.org, delete the backend\.venv folder and try again. / 如果一直失败，请从 python.org 安装 Python 3.12，删掉 backend\.venv 文件夹再试。
goto venv_giveup
:venv_failed
echo [backend] Could not create the virtual environment in backend\.venv - a file there may be in use. / 创建虚拟环境失败，backend\.venv 里可能有文件被占用。
echo           Close other Marea and Python windows or pause your antivirus, delete the backend\.venv folder, then open Marea again. / 请关掉其他 Marea 和 Python 窗口，或暂停杀毒软件，删掉 backend\.venv 文件夹后重新打开 Marea。
:venv_giveup
call :proxyoff
rmdir /s /q backend\.venv 2>nul
pause
exit /b 1
:pip_ok
rem 上次没装完（窗口被关掉）或者 requirements.txt 更新了：和上次装好时留下的副本不一样就再装一遍。
rem 包都已经装好时 pip install 不用下载，很快就过。
fc /b backend\requirements.txt backend\.venv\marea-req.txt >nul 2>nul
if not errorlevel 1 goto deps_ok
echo [backend] Installing backend packages - needs internet, a few minutes... / 正在安装后端依赖（需要联网，约几分钟）……
call :fixpip
rem A pip upgrade cut short can leave pip uninstalled: put the bundled copy back, and if even that
rem does not help, rebuild the venv once.
rem 升级 pip 被打断可能把 pip 弄没：先用自带的补回来，还不行就重建一次虚拟环境。
call :pipok
if not errorlevel 1 goto pip_still_ok
backend\.venv\Scripts\python -m ensurepip --upgrade --default-pip >nul 2>nul
call :pipok
if not errorlevel 1 goto pip_still_ok
if defined MAREA_REBUILT goto pip_failed
set "MAREA_REBUILT=1"
goto venv_rebuild
:pip_still_ok
backend\.venv\Scripts\python -m pip install --timeout 30 --retries 1 -r backend\requirements.txt
if errorlevel 1 backend\.venv\Scripts\python -m pip install --timeout 30 -i %PIP_MIRROR% -r backend\requirements.txt
if not errorlevel 1 goto deps_installed
call :proxyoff
echo [backend] Installing backend packages failed - check the network and open Marea again. / 安装后端依赖失败，请检查网络后重新打开 Marea。
echo           If it keeps failing, delete the backend\.venv folder and try again. / 如果一直失败，删掉 backend\.venv 文件夹再试。
pause
exit /b 1
:deps_installed
copy /y backend\requirements.txt backend\.venv\marea-req.txt >nul
:deps_ok
rem The proxy set for pip must not reach the services (see :proxyoff). / 给 pip 设的代理不能带进服务窗口。
call :proxyoff
start "Marea backend :%BACKEND_PORT%" cmd /k "cd /d backend && .venv\Scripts\python -m uvicorn app.main:app --port %BACKEND_PORT% --no-access-log --no-use-colors"
:backend_done

rem ── 4. 前端 ──
call :busy %FRONTEND_PORT%
if errorlevel 1 goto frontend_start
call :ismarea "http://127.0.0.1:%FRONTEND_PORT%/js/config.js" "apiBase"
if errorlevel 1 goto frontend_taken
echo [frontend] Port %FRONTEND_PORT% already serves Marea's web page - using it. / 端口 %FRONTEND_PORT% 已经有 Marea 前端在运行，直接使用它。
goto frontend_done
:frontend_taken
echo.
echo [frontend] Port %FRONTEND_PORT% is used by another program, not by Marea. / 端口 %FRONTEND_PORT% 被别的程序占用，不是 Marea。
echo            Close that program and open Marea again, or set FRONTEND_PORT in config.env to a free port. / 请关掉它再打开 Marea，或者把 config.env 里的 FRONTEND_PORT 改成空闲端口。
echo            If an older Marea window is still open, close it first. / 如果还开着以前的 Marea 窗口，先把它关掉。
pause
exit /b 1
:frontend_start
start "Marea frontend :%FRONTEND_PORT%" cmd /k "cd /d frontend && python serve.py %FRONTEND_PORT%"
:frontend_done

rem ── 5. 前端和后端都开始监听了再打开网页（最多等约 60 秒）：后端还没起来时网页会落到演示模式 ──
echo Waiting for the services to start - up to 60 seconds... / 正在等待服务启动，最多 60 秒……
set /a WAITED=0
:waitready
call :busy %FRONTEND_PORT%
if errorlevel 1 goto notready
call :busy %BACKEND_PORT%
if not errorlevel 1 goto ready
:notready
set /a WAITED+=1
if %WAITED% geq 60 goto waittimeout
timeout /t 1 /nobreak >nul
goto waitready
:waittimeout
echo [warn]    The backend or frontend did not start within 60 seconds - see their windows for errors. / 60 秒内后端或前端没有启动，请看它们窗口里的报错。
echo           The page opens anyway and runs as the demo until the backend answers. / 网页照常打开，后端响应之前以演示模式运行。
:ready
start "" http://localhost:%FRONTEND_PORT%/
echo.
echo  Web page / 前端        http://localhost:%FRONTEND_PORT%/
echo  API docs / 后端文档    http://127.0.0.1:%BACKEND_PORT%/docs
echo  Skill    / skill 服务  http://localhost:%SKILL_PORT%/
echo.
echo Each service runs in its own window; close that window to stop it. / 三个服务各在自己的窗口里运行，关掉窗口即停止。
pause
exit /b 0

:pyok
rem 能用的 Python 3.9+ 返回 0。微软商店版不算：它在 AppData 下建的 venv 会被重定向到别处，
rem cmd 看不到，后端装不上；返回 1 后会改用下载到 .tools\python 的便携版。
rem A crashed python exits with a negative code, which "if errorlevel 1" misses: that returns 1 too.
call python -c "import sys; sys.exit(0 if sys.version_info >= (3, 9) and 'WindowsApps' not in sys.prefix else 1)" >nul 2>nul
if errorlevel 1 exit /b 1
if not errorlevel 0 exit /b 1
exit /b 0

:busy
rem 端口上已经有服务在监听时返回 0，IPv4 和 IPv6 都算（比如之前打开的 Marea 还没关）
netstat -ano | findstr /r /c:":%1 .*LISTENING" >nul
exit /b %errorlevel%

:ismarea
rem 参数：网址、Marea 的回复里一定有的文字。是 Marea 返回 0，不是返回 1。
rem 没有 curl.exe（Windows 10 1803 之前）就没法判断，照旧当作 Marea 直接用。
where curl.exe >nul 2>nul || exit /b 0
curl.exe -s -m 3 --noproxy "*" %1 | findstr /l /c:%2 >nul
exit /b %errorlevel%

:pipok
rem backend\.venv 里的 pip 能用返回 0（崩溃时的负数退出码也算不能用）
backend\.venv\Scripts\python -m pip --version >nul 2>nul
if errorlevel 1 exit /b 1
if not errorlevel 0 exit /b 1
exit /b 0

:nodeok
node -e "process.exit(+process.versions.node.split('.')[0] >= 18 ? 0 : 1)" >nul 2>nul
exit /b %errorlevel%

:fixpip
rem 开着系统代理的电脑上，venv 里自带的旧版 pip 走注册表代理会报
rem “check_hostname requires server_hostname”或 SSLEOFError；只升 pip 也躲不开。
rem 先直接试；失败就读注册表里的系统代理（:sysproxy），给 pip 显式 http:// 前缀的代理再装。
echo [backend] Updating pip first... / 先升级 pip……
backend\.venv\Scripts\python -m pip install -U pip --timeout 15 --retries 1 >nul 2>nul
if not errorlevel 1 exit /b 0
call :sysproxy
if not defined MAREA_PROXY exit /b 0
backend\.venv\Scripts\python -m pip install -U pip --timeout 15 --retries 1 >nul 2>nul
exit /b 0

:sysproxy
rem Hands pip the Windows system proxy as http://host:port (HTTP_PROXY / HTTPS_PROXY) and sets
rem MAREA_PROXY so :proxyoff can take it away again. A proxy the user set already is left alone.
rem 把 Windows 系统代理以 http://host:port 交给 pip；用户自己设过 HTTP_PROXY 就不动。
if defined HTTPS_PROXY exit /b 0
if defined HTTP_PROXY exit /b 0
rem 系统代理关着（ProxyEnable 不是 0x1）时，注册表里留下的代理地址多半不通，不能用
set "SYS_PROXY_ON="
for /f "tokens=3" %%e in ('reg query "HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings" /v ProxyEnable 2^>nul ^| findstr REG_DWORD') do set "SYS_PROXY_ON=%%e"
if not "%SYS_PROXY_ON%"=="0x1" exit /b 0
set "SYS_PROXY="
for /f "tokens=3" %%p in ('reg query "HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings" /v ProxyServer 2^>nul ^| findstr REG_SZ') do set "SYS_PROXY=%%p"
if "%SYS_PROXY%"=="" exit /b 0
rem 注：ProxyServer 是 http=…;https=… 多协议写法的机器（少见）这段不适用，手动设 HTTP_PROXY 即可
echo [backend] Using the system proxy %SYS_PROXY% for pip... / 检测到系统代理 %SYS_PROXY%，pip 改走它……
set "HTTP_PROXY=http://%SYS_PROXY%"
set "HTTPS_PROXY=http://%SYS_PROXY%"
set "MAREA_PROXY=1"
exit /b 0

:proxyoff
rem The proxy :sysproxy set is for pip only. The service windows inherit this environment, and with
rem HTTP_PROXY set Python sends even 127.0.0.1 calls (backend to skill) through the proxy.
rem :sysproxy 设的代理只给 pip 用；服务窗口会继承环境变量，带着它连 127.0.0.1 也会走代理。
if not defined MAREA_PROXY exit /b 0
set "HTTP_PROXY="
set "HTTPS_PROXY="
set "MAREA_PROXY="
exit /b 0
