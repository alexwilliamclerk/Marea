# Puts Python 3.12 into .tools\python (Windows) when the computer has no suitable Python.
# No admin rights needed; delete .tools\ to remove it.
#  1. The official portable build from NuGet (the "python" package published by the Python team):
#     unzip and use, with pip and venv, nothing registered on the system.
#  2. If NuGet cannot be reached: the official installer from python.org (or the Huawei Cloud
#     mirror), run silently as a per-user install into the same folder.
# Messages are English first, then Chinese: an English Windows console shows Chinese as boxes.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'   # the progress bar makes downloads many times slower
# Windows PowerShell 5.1 does not always offer TLS 1.2, which the download sites require.
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
$version = '3.12.10'
$root = Split-Path -Parent $PSScriptRoot
$dest = Join-Path $root '.tools\python'
if (Test-Path (Join-Path $dest 'python.exe')) { exit 0 }

# Renames a folder. Antivirus can hold freshly unpacked files for a moment, so it tries 3 times.
function Move-Folder([string]$From, [string]$To) {
  for ($attempt = 1; $attempt -le 3; $attempt++) {
    try { Move-Item -LiteralPath $From -Destination $To; return }
    catch { if ($attempt -eq 3) { throw }; Start-Sleep -Seconds 2 }
  }
}

# Unpack inside .tools, not in %TEMP%, so the final move into .tools\python is a rename on the same
# drive: Windows PowerShell 5.1 cannot move a folder to another drive (project on D:\, %TEMP% on C:\).
New-Item -ItemType Directory -Path (Join-Path $root '.tools') -Force | Out-Null
$tmp = Join-Path $root ('.tools\tmp-python-' + [guid]::NewGuid().ToString('N').Substring(0, 8))
New-Item -ItemType Directory -Path $tmp | Out-Null
try {
  try {
    Write-Host "[python]  Downloading portable Python $version (NuGet, about 15 MB) ... / 正在下载 Python $version 便携版（NuGet，约 15 MB）……"
    $pkg = Join-Path $tmp 'python.zip'
    Invoke-WebRequest -Uri "https://api.nuget.org/v3-flatcontainer/python/$version/python.$version.nupkg" -OutFile $pkg -UseBasicParsing -TimeoutSec 600
    Expand-Archive -Path $pkg -DestinationPath (Join-Path $tmp 'pkg')
    if (Test-Path $dest) { Remove-Item $dest -Recurse -Force }
    Move-Folder (Join-Path $tmp 'pkg\tools') $dest
  } catch {
    Write-Host "[python]  NuGet did not work ($($_.Exception.Message)); using the official installer instead ... / NuGet 不可用，改用官方安装包……"
    $exe = Join-Path $tmp "python-$version-amd64.exe"
    $ok = $false
    foreach ($u in "https://www.python.org/ftp/python/$version/python-$version-amd64.exe", "https://mirrors.huaweicloud.com/python/$version/python-$version-amd64.exe") {
      try { Invoke-WebRequest -Uri $u -OutFile $exe -UseBasicParsing -TimeoutSec 900; $ok = $true; break } catch { }
    }
    if (-not $ok) { Write-Host 'Downloading Python failed: neither python.org nor the Huawei Cloud mirror can be reached. / 下载 Python 失败：python.org 和华为云镜像都连不上。'; exit 1 }
    # One argument string with TargetDir in quotes: Windows PowerShell 5.1 joins an argument array
    # with spaces and adds no quotes, so a folder name with a space would be cut in two.
    $p = Start-Process -FilePath $exe -Wait -PassThru -ArgumentList ('/quiet InstallAllUsers=0 TargetDir="{0}" PrependPath=0 Include_launcher=0 Include_test=0 Shortcuts=0 AssociateFiles=0' -f $dest)
    if ($p.ExitCode -ne 0) { Write-Host "The Python installer failed (exit code $($p.ExitCode)). / Python 安装程序出错（代码 $($p.ExitCode)）。"; exit 1 }
  }
  # The installer can report success yet install elsewhere (for example over an existing Python 3.12).
  if (-not (Test-Path (Join-Path $dest 'python.exe'))) {
    Write-Host 'Python did not end up in .tools\python. Install Python 3.9 or newer from python.org (tick "Add python.exe to PATH"), then start Marea again. / Python 没有装到 .tools\python。请从 python.org 安装 Python 3.9 或更新版本（勾选 "Add python.exe to PATH"），然后重新启动 Marea。'
    exit 1
  }
  & (Join-Path $dest 'python.exe') --version
  Write-Host "[python]  Python is ready (in .tools\python). / 已装好 Python（在 .tools\python）。"
} catch {
  Write-Host "Installing Python failed: $($_.Exception.Message) / 安装 Python 失败。"
  exit 1
} finally {
  Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue
}
