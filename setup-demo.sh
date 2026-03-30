#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORT="${PORT:-8000}"
HOST="${HOST:-127.0.0.1}"
URL="http://${HOST}:${PORT}"

print_header() {
  printf '\n%s\n' "Atlas Admin Prototype Setup"
  printf '%s\n' "Project root: ${ROOT_DIR}"
  printf '%s\n\n' "Target URL: ${URL}"
}

open_browser_if_possible() {
  if command -v open >/dev/null 2>&1; then
    open "${URL}" >/dev/null 2>&1 || true
  fi
}

start_with_python3() {
  cd "${ROOT_DIR}"
  printf '%s\n' "Starting static server with python3..."
  open_browser_if_possible
  exec python3 -m http.server "${PORT}" --bind "${HOST}"
}

start_with_python() {
  cd "${ROOT_DIR}"
  printf '%s\n' "Starting static server with python..."
  open_browser_if_possible
  exec python -m http.server "${PORT}" --bind "${HOST}"
}

start_with_ruby() {
  cd "${ROOT_DIR}"
  printf '%s\n' "Starting static server with ruby..."
  open_browser_if_possible
  exec ruby -run -e httpd . -p "${PORT}" -b "${HOST}"
}

start_with_php() {
  cd "${ROOT_DIR}"
  printf '%s\n' "Starting static server with php..."
  open_browser_if_possible
  exec php -S "${HOST}:${PORT}"
}

print_header

printf '%s\n' "No build dependencies are required for this prototype."
printf '%s\n' "The server will keep running until you stop it with Ctrl+C."
printf '%s\n\n' "Open ${URL} in your browser if it does not open automatically."

if command -v python3 >/dev/null 2>&1; then
  start_with_python3
elif command -v python >/dev/null 2>&1; then
  start_with_python
elif command -v ruby >/dev/null 2>&1; then
  start_with_ruby
elif command -v php >/dev/null 2>&1; then
  start_with_php
else
  printf '%s\n' "No supported local static server command was found."
  printf '%s\n' "Install one of these and run the script again:"
  printf '%s\n' "- python3"
  printf '%s\n' "- python"
  printf '%s\n' "- ruby"
  printf '%s\n' "- php"
  exit 1
fi
