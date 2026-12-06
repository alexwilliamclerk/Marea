# Run by MareaSetup.exe (embedded in it): copies the project out of the zip the exe carries,
# keeps the user's config.env, and puts "Marea" on the desktop and in the Start menu.
# Starting Marea afterwards is the exe's job.
# Messages are English first, then Chinese: an English Windows console shows Chinese as boxes.
param([Parameter(Mandatory = $true)][string]$Zip, [Parameter(Mandatory = $true)][string]$Dest)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem

New-Item -ItemType Directory -Force -Path $Dest | Out-Null
$Dest = (Resolve-Path -LiteralPath $Dest).Path.TrimEnd('\')
$root = $Dest + '\'

# An update while Marea runs: Windows cannot overwrite the running Marea.exe, and the old services
# would go on serving the old code. So first close this folder's Marea: its own programs, matched by
# full path (nothing else is touched, even in a shared folder), the cmd.exe running start-all.bat,
# and the service windows and node/python that it opened. Best effort: a file that is still locked
# is set aside further down.
try {
  $all = @(Get-CimInstance -ClassName Win32_Process)
  $byId = @{}
  foreach ($p in $all) { $byId[[long]$p.ProcessId] = $p }
  $own = @('Marea.exe', '.tools\node\node.exe', '.tools\python\python.exe', '.tools\python\pythonw.exe',
    'backend\.venv\Scripts\python.exe', 'backend\.venv\Scripts\pythonw.exe') | ForEach-Object { $root + $_ }
  $stop = @{}
  foreach ($p in $all) {
    $line = [string]$p.CommandLine
    $parent = $byId[[long]$p.ParentProcessId]
    # start-all.bat from this folder: double-clicked (full path in the command line), or run by this
    # folder's Marea.exe or by MareaSetup.exe (an earlier install that is still open)
    $startAll = ($p.Name -eq 'cmd.exe' -and $line -like '*start-all.bat*' -and
      ($line.IndexOf($root + 'start-all.bat', [StringComparison]::OrdinalIgnoreCase) -ge 0 -or
       ($parent -and ($parent.ExecutablePath -eq ($root + 'Marea.exe') -or $parent.Name -like 'MareaSetup*.exe'))))
    if ($startAll -or ($p.ExecutablePath -and $own -contains $p.ExecutablePath)) { $stop[[long]$p.ProcessId] = $p }
  }
  do {   # what those started; the start-time check skips processes that only reuse an old id
    $more = $false
    foreach ($p in $all) {
      $parent = $stop[[long]$p.ParentProcessId]
      if ($parent -and -not $stop.ContainsKey([long]$p.ProcessId) -and $p.CreationDate -ge $parent.CreationDate -and
          @('cmd.exe', 'node.exe', 'python.exe', 'pythonw.exe', 'powershell.exe') -contains $p.Name) {
        $stop[[long]$p.ProcessId] = $p
        $more = $true
      }
    }
  } while ($more)
  $stop.Remove([long]$PID)
  if ($byId[[long]$PID]) { $stop.Remove([long]$byId[[long]$PID].ParentProcessId) }
  if ($stop.Count) {
    Write-Host 'Closing the Marea that is still running from this folder ... / 正在关闭这个文件夹里正在运行的 Marea……'
    foreach ($id in @($stop.Keys)) { Stop-Process -Id $id -Force -ErrorAction SilentlyContinue }
    Start-Sleep -Seconds 1
  }
} catch { }
# Old copies that an earlier update had to set aside (see below); one that still runs stays.
Get-ChildItem -LiteralPath $Dest -Filter '*.old-??????' -File -Force -ErrorAction SilentlyContinue |
  Remove-Item -Force -ErrorAction SilentlyContinue

$archive = [System.IO.Compression.ZipFile]::OpenRead($Zip)
$count = 0
try {
  foreach ($entry in $archive.Entries) {
    $path = [System.IO.Path]::GetFullPath((Join-Path $Dest ($entry.FullName -replace '/', '\')))
    if (-not $path.StartsWith($root, [StringComparison]::OrdinalIgnoreCase)) { continue }   # never outside $Dest
    if ($entry.FullName.EndsWith('/')) { New-Item -ItemType Directory -Force -Path $path | Out-Null; continue }
    # What the user already has and the zip does not carry (.tools, backend\.venv, backend\data)
    # is untouched; an existing config.env is kept.
    if ($entry.FullName -ieq 'config.env' -and (Test-Path -LiteralPath $path)) {
      Write-Host 'Keeping your existing config.env. / 保留你原来的 config.env。'
      continue
    }
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $path) | Out-Null
    try {
      [System.IO.Compression.ZipFileExtensions]::ExtractToFile($entry, $path, $true)
    } catch {
      # Still in use (a Marea.exe that could not be closed): a running exe cannot be overwritten but
      # can be renamed, so move it aside and write the new one. The next update deletes the old copy.
      if (-not (Test-Path -LiteralPath $path)) { throw }
      [System.IO.File]::Move($path, $path + '.old-' + [guid]::NewGuid().ToString('N').Substring(0, 6))
      [System.IO.Compression.ZipFileExtensions]::ExtractToFile($entry, $path, $true)
    }
    $count++
  }
} finally {
  $archive.Dispose()
}
Write-Host "Copied $count files. / 已复制 $count 个文件。"

$exe = Join-Path $Dest 'Marea.exe'
$shell = New-Object -ComObject WScript.Shell
foreach ($folder in @([Environment]::GetFolderPath('Desktop'), [Environment]::GetFolderPath('Programs'))) {
  if (-not $folder) { continue }
  try {
    $link = $shell.CreateShortcut((Join-Path $folder 'Marea.lnk'))
    $link.TargetPath = $exe
    $link.WorkingDirectory = $Dest
    $link.IconLocation = "$exe,0"
    $link.Description = 'Marea 智能出海销售顾问'
    $link.Save()
  } catch {
    Write-Host "(Could not put a shortcut in ${folder}: $($_.Exception.Message)) / （没能在 $folder 放快捷方式）"
  }
}
Write-Host 'Added a "Marea" shortcut to the desktop and the Start menu; double-click it to start Marea from now on. / 已在桌面和开始菜单放好「Marea」，以后双击它启动。'
