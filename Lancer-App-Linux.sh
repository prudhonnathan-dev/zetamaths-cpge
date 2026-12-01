#!/usr/bin/env bash
cd "$(dirname "$0")"

if command -v node >/dev/null 2>&1; then
  exec node server.js
fi

HTML_URL="file://$(pwd)/index.html"
for bin in google-chrome chromium chromium-browser microsoft-edge; do
  if command -v "$bin" >/dev/null 2>&1; then
    nohup "$bin" --app="$HTML_URL" >/dev/null 2>&1 &
    exit 0
  fi
done

xdg-open "./index.html" >/dev/null 2>&1 &
