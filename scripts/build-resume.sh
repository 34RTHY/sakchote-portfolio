#!/bin/bash
# Builds public/resume.pdf from resume/resume.html with headless Chromium.
#
# Usage:
#   ./scripts/build-resume.sh            # finds a Chromium on this machine
#   CHROME=/path/to/chrome ./scripts/build-resume.sh
#
# The page is set in P052 (the URW Palatino clone that ships with ghostscript
# fonts on Linux). Without it the browser falls back to another serif and the
# text may no longer fit, so the script stops if the font is missing.
# It also stops if the PDF is not exactly one page.

set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
src="$root/resume/resume.html"
out="$root/public/resume.pdf"

find_chrome() {
  if [ -n "${CHROME:-}" ]; then echo "$CHROME"; return; fi
  local c
  for c in chromium chromium-browser google-chrome-stable google-chrome; do
    if command -v "$c" >/dev/null 2>&1; then command -v "$c"; return; fi
  done
  # A Chromium that Playwright downloaded, newest first.
  c="$(ls -d "$HOME"/.cache/ms-playwright/chromium_headless_shell-*/chrome-*/chrome-headless-shell 2>/dev/null | sort -V | tail -1)"
  if [ -n "$c" ]; then echo "$c"; return; fi
  c="$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux*/chrome 2>/dev/null | sort -V | tail -1)"
  if [ -n "$c" ]; then echo "$c"; return; fi
  return 1
}

chrome="$(find_chrome)" || {
  echo "No Chromium found. Install one, or set CHROME=/path/to/chrome." >&2
  exit 1
}

if command -v fc-list >/dev/null 2>&1 && ! fc-list : family | grep -qx "P052"; then
  echo "The P052 font is not installed (package: gsfonts or fonts-urw-base35). Install it and run again." >&2
  exit 1
fi

tmp="$(mktemp --suffix=.pdf)"
trap 'rm -f "$tmp"' EXIT

"$chrome" --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$tmp" "file://$src" >/dev/null 2>&1

if command -v pdfinfo >/dev/null 2>&1; then
  pages="$(pdfinfo "$tmp" | awk '/^Pages:/ {print $2}')"
  if [ "$pages" != "1" ]; then
    echo "The resume is $pages pages. Shorten resume/resume.html until it fits on one, then run again." >&2
    exit 1
  fi
fi

mv "$tmp" "$out"
trap - EXIT
echo "Wrote $out"
