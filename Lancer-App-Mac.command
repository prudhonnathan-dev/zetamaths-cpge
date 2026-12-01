#!/bin/bash
cd "$(dirname "$0")"

if command -v node >/dev/null 2>&1; then
  exec node server.js
fi

if command -v python3 >/dev/null 2>&1; then
  PORT=4173
  python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
  SERVER_PID=$!
  trap 'kill "$SERVER_PID" 2>/dev/null' EXIT
  sleep 0.6
  URL="http://127.0.0.1:$PORT/"
  if [ -x "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" ]; then
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --app="$URL" >/dev/null 2>&1 &
  elif [ -x "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" ]; then
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" --app="$URL" >/dev/null 2>&1 &
  else
    open "$URL"
  fi
  echo "Major CPGE ouvert sur $URL (fermez ce terminal ou faites Ctrl+C pour quitter)"
  wait "$SERVER_PID"
  exit 0
fi

open "./index.html"
