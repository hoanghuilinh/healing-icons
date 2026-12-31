#!/bin/bash
# Lấy bản cũ (đang chạy trên web) cho trang so sánh: scripts/motion-compare/lay-cu.sh <thư mục cu, tuyệt đối>
set -e
cd "$(dirname "$0")/../.."; git fetch -q origin main
W=$(mktemp -d)/main; git worktree add -q --detach "$W" origin/main; ln -s "$PWD/node_modules" "$W/node_modules"
(cd "$W" && node --experimental-strip-types --no-warnings scripts/icons-build.ts > /dev/null)
mkdir -p "$1"; cp "$W/src/generated/icons.json" "$1/icons.json"; cp "$W"/public/data/motion.*.json "$1/motion.json"
git worktree remove --force "$W"; ls -la "$1"
