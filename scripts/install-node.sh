#!/usr/bin/env bash
# Downloads the latest Node.js LTS into .tools/node (macOS / Linux). No admin rights needed and
# nothing outside this project folder changes; delete .tools/ to remove it.
# Tries nodejs.org first, then the npmmirror copy (faster from mainland China), and checks the
# download against the release's SHA-256 list before unpacking.
set -euo pipefail
cd "$(dirname "$0")/.."
DEST=.tools/node
[ -x "$DEST/bin/node" ] && exit 0

case "$(uname -s)" in Darwin) os=darwin ;; Linux) os=linux ;; *) echo "不支持的系统：$(uname -s)"; exit 1 ;; esac
case "$(uname -m)" in arm64|aarch64) arch=arm64 ;; x86_64|amd64) arch=x64 ;; *) echo "不支持的处理器：$(uname -m)"; exit 1 ;; esac

base=''; index=''
for b in https://nodejs.org/dist https://npmmirror.com/mirrors/node; do
  if index=$(curl -fsSL --max-time 20 "$b/index.json"); then base=$b; break; fi
done
[ -n "$base" ] || { echo "连不上 Node.js 的下载站（nodejs.org、npmmirror.com）。"; exit 1; }
ver=$(printf '%s' "$index" | python3 -c 'import json,sys; print(next(r["version"] for r in json.load(sys.stdin) if r.get("lts")))')
file="node-$ver-$os-$arch.tar.gz"
echo "[node]    下载 Node.js $ver（$file，约 50 MB），来源 $base ……"

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
curl -fL --retry 2 --max-time 900 -o "$tmp/$file" "$base/$ver/$file"
curl -fsSL --max-time 60 -o "$tmp/SHASUMS256.txt" "$base/$ver/SHASUMS256.txt"
expected=$(awk -v f="$file" '$2 == f { print $1 }' "$tmp/SHASUMS256.txt")
if command -v shasum >/dev/null; then actual=$(shasum -a 256 "$tmp/$file" | awk '{print $1}'); else actual=$(sha256sum "$tmp/$file" | awk '{print $1}'); fi
[ -n "$expected" ] && [ "$expected" = "$actual" ] || { echo "Node.js 校验失败（下载不完整或被篡改），已放弃。"; exit 1; }

tar -xzf "$tmp/$file" -C "$tmp"
mkdir -p .tools
rm -rf "$DEST"
mv "$tmp/node-$ver-$os-$arch" "$DEST"
echo "[node]    已装好：$("$DEST/bin/node" --version)（在 $DEST）"
