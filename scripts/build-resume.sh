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
#
# A copy with a student id beside the name (for a professor, never for the site):
#   STUDENT_ID=1234567890 OUT=~/Documents/resume-with-id.pdf ./scripts/build-resume.sh
# The id is passed in here and is never written into this public repo, and the
# copy must be written outside it.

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

# Text checks first: wording, claim ids, keywords, word budget, ledger.
"$root/scripts/check-resume.sh" "$src" || {
  echo "The resume was not built. Fix the points above and run again." >&2
  exit 1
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
page="$src"
tmp_html=""
trap 'rm -f "$tmp" "$tmp_html"' EXIT

if [ -n "${STUDENT_ID:-}" ]; then
  case "$STUDENT_ID" in *[!0-9]*) echo "STUDENT_ID must be digits only." >&2; exit 1 ;; esac
  [ -n "${OUT:-}" ] || { echo "Set OUT to where the copy with the id should go, outside this repo." >&2; exit 1; }
  out="$(realpath -m "$OUT")"
  case "$out" in "$root"/*) echo "OUT is inside the repo. The repo is public; write the copy somewhere else, for example ~/Documents." >&2; exit 1 ;; esac
  tmp_html="$(mktemp --suffix=.html)"
  sed -e "s|<h1>\\(.*\\)</h1>|<h1>\\1 <span class=\"sid\">$STUDENT_ID</span></h1>|" "$src" > "$tmp_html"
  grep -q "class=\"sid\">$STUDENT_ID<" "$tmp_html" || { echo "Could not place the id beside the name: the <h1> line in the resume changed shape." >&2; exit 1; }
  page="$tmp_html"
fi

"$chrome" --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$tmp" "file://$page" >/dev/null 2>&1

if command -v pdfinfo >/dev/null 2>&1; then
  pages="$(pdfinfo "$tmp" | awk '/^Pages:/ {print $2}')"
  if [ "$pages" != "1" ]; then
    echo "The resume is $pages pages. Shorten resume/resume.html until it fits on one, then run again." >&2
    exit 1
  fi
fi

# The name and the section headings must come out of the PDF as whole words:
# a resume parser reads the text, not the picture.
if command -v pdftotext >/dev/null 2>&1; then
  extracted="$(pdftotext "$tmp" - | tr -s ' \n' ' ')"
  while IFS= read -r heading; do
    [ -n "$heading" ] || continue
    upper="$(printf '%s' "$heading" | tr '[:lower:]' '[:upper:]' | sed -e 's/&AMP;/\&/g')"
    case "$extracted" in
      *"$heading"*|*"$upper"*) ;;
      *) echo "\"$heading\" does not come out of the PDF as written (a parser would misread it). Letter-spacing with kerning splits words: keep font-kerning: none on that heading." >&2; exit 1 ;;
    esac
  done < <(sed -n -e 's|.*<h1>\([^<]*\).*|\1|p' -e 's|.*<h2>\([^<]*\)</h2>.*|\1|p' "$src")
fi

mv "$tmp" "$out"
rm -f "$tmp_html"
trap - EXIT
echo "Wrote $out"
