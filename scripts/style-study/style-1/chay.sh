#!/usr/bin/env bash
# Kết xuất nhiều hình, 2 hình một lúc: bash chay.sh <cỡ> <mẫu> <tên...>   (ra ở ra/hinh/<tên>.png; đổi python bằng biến PY)
set -euo pipefail
cd "$(dirname "$0")"; mkdir -p ra/hinh; co=$1; mau=$2; shift 2
[ -d ra/st ] || node sticker.mjs
printf '%s\n' "$@" | xargs -P 2 -I{} "${PY:-python3}" hinh.py {} "ra/hinh/{}.png" "$co" "$mau" 2
