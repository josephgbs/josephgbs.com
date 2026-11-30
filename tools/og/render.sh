#!/usr/bin/env bash
# Renders the social preview images and the touch icon from tools/og/og.html with headless Chrome/Edge.
# Usage (Git Bash, from the repo root): bash tools/og/render.sh
set -euo pipefail
cd "$(dirname "$0")/../.."

BROWSER="${BROWSER:-}"
for candidate in "/c/Program Files/Google/Chrome/Application/chrome.exe" "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"; do
  [ -z "$BROWSER" ] && [ -x "$candidate" ] && BROWSER="$candidate"
done
[ -n "$BROWSER" ] || { echo "Set BROWSER to a Chrome/Edge executable" >&2; exit 1; }

PAGE="file:///$(pwd -W 2>/dev/null || pwd)/tools/og/og.html"
shot() { "$BROWSER" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=3000 --window-size="$1" --screenshot="$(pwd -W 2>/dev/null || pwd)/public/$2" "$PAGE$3" >/dev/null 2>&1; }

shot 1200,630 og-en.png "?lang=en"
shot 1200,630 og-es.png "?lang=es"
shot 180,180 apple-touch-icon.png "?icon=1"
ls -la public/og-en.png public/og-es.png public/apple-touch-icon.png
