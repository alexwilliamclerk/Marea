# Puts pip into a Python virtual environment that has none (start-all.bat / backend\run.bat make
# the venv with --without-pip when the Python on this computer cannot copy pip in by itself).
# Downloads the official get-pip.py from bootstrap.pypa.io (Windows PowerShell uses the system
# proxy for the download; the bat files hand pip that proxy in HTTP_PROXY / HTTPS_PROXY), runs it
# with that venv's python, and falls back to the Tsinghua PyPI mirror for the packages.
# Messages are English first, then Chinese: an English Windows console shows Chinese as boxes.
param([Parameter(Mandatory = $true)][string]$Python)
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'   # the progress bar makes downloads many times slower
# Windows PowerShell 5.1 does not always offer TLS 1.2, which the download site requires.
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
if (-not (Test-Path -LiteralPath $Python)) { Write-Host "No python.exe at $Python. / 找不到 $Python。"; exit 1 }

# In %TEMP% with a unique name, removed in finally: a window closed half-way leaves nothing in the venv.
$getPip = Join-Path ([IO.Path]::GetTempPath()) ('marea-get-pip-' + [guid]::NewGuid().ToString('N').Substring(0, 8) + '.py')
$code = 1
try {
  # The plain get-pip.py supports only the Python versions the newest pip supports (3.10+ as of
  # 2026-12); older ones have their own copy under /pip/<major.minor>/, which is tried first.
  $ErrorActionPreference = 'Continue'
  $version = (& $Python -c "import sys; print(*sys.version_info[:2], sep='.')" 2>$null | Select-Object -First 1)
  $ErrorActionPreference = 'Stop'
  $urls = @()
  if ($version -match '^\d+\.\d+$') { $urls += "https://bootstrap.pypa.io/pip/$version/get-pip.py" }
  $urls += 'https://bootstrap.pypa.io/get-pip.py'
  $downloaded = $false
  foreach ($u in $urls) {
    try {
      Write-Host "[backend] Downloading $u ... / 正在下载 get-pip.py……"
      Invoke-WebRequest -Uri $u -OutFile $getPip -UseBasicParsing -TimeoutSec 120
      $downloaded = $true
      break
    } catch {
      Write-Host "[backend]   $($_.Exception.Message)"
    }
  }
  if (-not $downloaded) {
    Write-Host '[backend] Could not download get-pip.py from bootstrap.pypa.io. / 下载 get-pip.py 失败。'
  } else {
    # pip writes warnings to stderr; under 'Stop' that could end the script before the mirror is tried.
    $ErrorActionPreference = 'Continue'
    & $Python $getPip --no-warn-script-location --timeout 30 --retries 1
    $code = $LASTEXITCODE
    if ($code -ne 0) {
      Write-Host '[backend] Trying the Tsinghua PyPI mirror ... / 改用清华 PyPI 镜像……'
      & $Python $getPip --no-warn-script-location --timeout 30 --retries 1 -i https://pypi.tuna.tsinghua.edu.cn/simple
      $code = $LASTEXITCODE
    }
  }
} catch {
  Write-Host "[backend] Installing pip failed: $($_.Exception.Message) / 安装 pip 失败。"
  $code = 1
} finally {
  Remove-Item -LiteralPath $getPip -Force -ErrorAction SilentlyContinue
}
exit $code
