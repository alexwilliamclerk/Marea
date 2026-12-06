# Downloads the latest Node.js LTS into .tools\node (Windows). No admin rights needed and nothing
# outside this project folder changes; delete .tools\ to remove it.
# Tries nodejs.org first, then the npmmirror copy (faster from mainland China), and checks the
# download against the release's SHA-256 list before unpacking.
# Messages are English first, then Chinese: an English Windows console shows Chinese as boxes.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'   # the progress bar makes downloads many times slower
# Windows PowerShell 5.1 does not always offer TLS 1.2, which both download sites require.
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
$root = Split-Path -Parent $PSScriptRoot
$dest = Join-Path $root '.tools\node'
if (Test-Path (Join-Path $dest 'node.exe')) { exit 0 }

# Renames a folder. Antivirus can hold freshly unpacked files for a moment, so it tries 3 times.
function Move-Folder([string]$From, [string]$To) {
  for ($attempt = 1; $attempt -le 3; $attempt++) {
    try { Move-Item -LiteralPath $From -Destination $To; return }
    catch { if ($attempt -eq 3) { throw }; Start-Sleep -Seconds 2 }
  }
}

$arch = if ($env:PROCESSOR_ARCHITECTURE -eq 'ARM64') { 'arm64' } else { 'x64' }
$base = $null; $index = $null
foreach ($b in 'https://nodejs.org/dist', 'https://npmmirror.com/mirrors/node') {
  try { $index = Invoke-RestMethod -Uri "$b/index.json" -TimeoutSec 20 -UseBasicParsing; $base = $b; break } catch { }
}
if (-not $base) { Write-Host 'Cannot reach the Node.js download sites (nodejs.org, npmmirror.com). / 连不上 Node.js 的下载站（nodejs.org、npmmirror.com）。'; exit 1 }
$ver = ($index | Where-Object { $_.lts } | Select-Object -First 1).version
$file = "node-$ver-win-$arch.zip"
Write-Host "[node]    Downloading Node.js $ver ($file, about 35 MB) from $base ... / 正在下载 Node.js $ver（约 35 MB）……"

# Unpack inside .tools, not in %TEMP%, so the final move into .tools\node is a rename on the same
# drive: Windows PowerShell 5.1 cannot move a folder to another drive (project on D:\, %TEMP% on C:\).
New-Item -ItemType Directory -Path (Join-Path $root '.tools') -Force | Out-Null
$tmp = Join-Path $root ('.tools\tmp-node-' + [guid]::NewGuid().ToString('N').Substring(0, 8))
New-Item -ItemType Directory -Path $tmp | Out-Null
try {
  Invoke-WebRequest -Uri "$base/$ver/$file" -OutFile (Join-Path $tmp $file) -UseBasicParsing
  $sums = (Invoke-WebRequest -Uri "$base/$ver/SHASUMS256.txt" -UseBasicParsing).Content
  if ($sums -is [byte[]]) { $sums = [Text.Encoding]::ASCII.GetString($sums) }
  $line = ($sums -split "`n") | Where-Object { $_.Trim().EndsWith(" $file") } | Select-Object -First 1
  $expected = ($line.Trim() -split '\s+')[0]
  $actual = (Get-FileHash -Path (Join-Path $tmp $file) -Algorithm SHA256).Hash.ToLower()
  if (-not $expected -or $expected -ne $actual) { Write-Host 'Node.js checksum check failed (download incomplete or altered), so it was not installed. / Node.js 校验失败（下载不完整或被篡改），已放弃。'; exit 1 }
  Expand-Archive -Path (Join-Path $tmp $file) -DestinationPath $tmp
  if (Test-Path $dest) { Remove-Item $dest -Recurse -Force }
  Move-Folder (Join-Path $tmp "node-$ver-win-$arch") $dest
  Write-Host "[node]    Node.js $ver is ready (in .tools\node). / 已装好 Node.js $ver（在 .tools\node）。"
} catch {
  Write-Host "Installing Node.js failed: $($_.Exception.Message) / 安装 Node.js 失败。"
  exit 1
} finally {
  Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue
}
