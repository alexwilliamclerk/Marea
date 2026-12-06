#!/bin/bash
# macOS：在 Finder 里双击这个文件，会打开“终端”启动全部服务并打开网页。
# 关掉终端窗口或按 Ctrl+C 即全部停止。（Windows 用 start-all.bat）
cd "$(dirname "$0")" || exit 1
./start-all.sh
echo
read -n 1 -s -r -p "已停止。按任意键关闭窗口……"
