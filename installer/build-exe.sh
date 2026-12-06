#!/usr/bin/env bash
# Builds the Windows programs on macOS or Linux, with the Zig toolchain in .tools/zig:
#   dist/Marea.exe       launcher (also copied into the project root)
#   dist/MareaSetup.exe  installer: Marea.exe + the whole project as a zip + a 16-byte trailer
# Usage: installer/build-exe.sh   (downloads Zig from ziglang.org into .tools/zig the first time)
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT=$PWD
ZIG=.tools/zig/zig
ZIG_VERSION=0.17.1

if [ ! -x "$ZIG" ]; then
  case "$(uname -s)-$(uname -m)" in
    Darwin-arm64) host=aarch64-macos ;; Darwin-x86_64) host=x86_64-macos ;;
    Linux-x86_64) host=x86_64-linux ;; Linux-aarch64) host=aarch64-linux ;;
    *) echo "不支持的系统：$(uname -sm)"; exit 1 ;;
  esac
  echo "[zig] 下载 Zig $ZIG_VERSION（$host，约 50 MB），来源 ziglang.org ……"
  sum=$(curl -fsSL https://ziglang.org/download/index.json | python3 -c "import json,sys; print(json.load(sys.stdin)['$ZIG_VERSION']['$host']['shasum'])")
  mkdir -p .tools && tmp=$(mktemp -d) && trap 'rm -rf "$tmp"' EXIT
  curl -fL -o "$tmp/zig.tar.xz" "https://ziglang.org/download/$ZIG_VERSION/zig-$host-$ZIG_VERSION.tar.xz"
  echo "$sum  $tmp/zig.tar.xz" | shasum -a 256 -c - >/dev/null || { echo "Zig 校验失败"; exit 1; }
  tar -xJf "$tmp/zig.tar.xz" -C "$tmp" && rm -rf .tools/zig && mv "$tmp/zig-$host-$ZIG_VERSION" .tools/zig
fi

mkdir -p dist
echo "[1/3] 编译启动器 Marea.exe ……"
(cd installer && "$ROOT/$ZIG" cc -target x86_64-windows-gnu -O2 -s -o "$ROOT/dist/Marea.exe" marea.c marea.rc -lshell32)
cp dist/Marea.exe Marea.exe

echo "[2/3] 打包项目文件 ……"
python3 -I - "$ROOT" dist/payload.zip <<'PY'
import os, re, sys, zipfile, fnmatch
root, out = sys.argv[1], sys.argv[2]
skip_dirs = {'.tools', '.claude', 'dist', '.git', 'node_modules', '__pycache__'}
skip_files = ['*.pyc', '.DS_Store', 'app.db', 'app.db-*', '*.zip', 'MareaSetup.exe']
n = 0
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    for dirpath, dirs, files in os.walk(root):
        rel = os.path.relpath(dirpath, root)
        dirs[:] = sorted(d for d in dirs if d not in skip_dirs and os.path.normpath(os.path.join(rel, d)) != os.path.join('backend', '.venv'))
        for f in sorted(files):
            if any(fnmatch.fnmatch(f, p) for p in skip_files): continue
            full = os.path.join(dirpath, f)
            arc = os.path.relpath(full, root).replace(os.sep, '/')
            if arc == 'config.env':
                # Never ship a filled-in secret: the Zhihu Access Secret line goes out empty.
                text = open(full, encoding='utf-8').read()
                text = re.sub(r'(?m)^(ZHIHU_ACCESS_SECRET=).*$', r'\1', text)
                z.writestr(arc, text.encode('utf-8'))
            else:
                z.write(full, arc)
            n += 1
print(f'      {n} 个文件（含 Marea.exe）')
PY

echo "[3/3] 生成安装包 MareaSetup.exe ……"
python3 -I - dist/Marea.exe dist/payload.zip dist/MareaSetup.exe <<'PY'
import struct, sys
exe, payload, out = sys.argv[1:4]
data = open(payload, 'rb').read()
with open(out, 'wb') as f:
    f.write(open(exe, 'rb').read())
    f.write(data)
    f.write(b'MAREAPK1' + struct.pack('<Q', len(data)))
PY
rm dist/payload.zip
ls -l dist/Marea.exe dist/MareaSetup.exe | awk '{printf "      %s  %.1f MB\n", $9, $5/1048576}'
echo "完成。dist/MareaSetup.exe 发给 Windows 用户，双击即可安装并启动。"
