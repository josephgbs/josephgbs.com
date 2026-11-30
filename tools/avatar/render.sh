#!/usr/bin/env bash
# Renders tools/avatar/avatar-{dark,light,navy}.png (800×800) with headless Chrome/Edge.
set -euo pipefail
cd "$(dirname "$0")/../.."
BROWSER="${BROWSER:-}"
for candidate in "/c/Program Files/Google/Chrome/Application/chrome.exe" "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"; do
  [ -z "$BROWSER" ] && [ -x "$candidate" ] && BROWSER="$candidate"
done
ROOT="$(pwd -W 2>/dev/null || pwd)"
for v in dark light navy; do
  "$BROWSER" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=3000 \
    --window-size=800,800 --screenshot="$ROOT/tools/avatar/avatar-$v.png" "file:///$ROOT/tools/avatar/avatar.html?v=$v" >/dev/null 2>&1
done
ls -la tools/avatar/*.png
