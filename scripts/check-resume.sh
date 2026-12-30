#!/bin/bash
# Text checks for the resume source. They need no browser, so CI runs them too.
#
# Usage:
#   ./scripts/check-resume.sh                 # checks resume/resume.html
#   ./scripts/check-resume.sh path/to/copy    # checks another copy (used by the test script)
#
# What it refuses, and why:
#   - long dashes and words the owner ruled out
#   - a "Tech:" line (they made the page dense; name the tech in a bullet or in Skills)
#   - a bullet with no claim id, or two statements sharing one
#   - a keyword from resume/keywords.txt that is no longer on the page
#   - more words than the page can hold without getting dense again
#   - on a machine that has the private claim ledger: a claim id with no row,
#     or with a row that is not cleared for a public page
#
# The ledger lives outside this public repo. Set RESUME_LEDGER to its path, or
# leave it unset to use the default below. When the file is absent (CI, another
# machine) the ledger check is skipped and says so.

set -uo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
src="${1:-$root/resume/resume.html}"
keywords="$root/resume/keywords.txt"
ledger="${RESUME_LEDGER:-$HOME/Projects/claude-context/projects/-home-earth-Projects-sakchote-portfolio/claude/resume-claim-ledger.md}"

# About 600 words fill one A4 page at 10pt. The type was raised from 9.5pt
# because the page read as a wall of text, so more words must not be bought
# by shrinking it again. Raise this only together with a look at the page.
max_words=605

fail=0
err() { echo "resume check: $*" >&2; fail=1; }

[ -f "$src" ] || { echo "resume check: $src not found" >&2; exit 2; }

body="$(sed -n '/<body>/,/<\/body>/p' "$src")"
text="$(printf '%s' "$body" | tr '\n' ' ' | sed -e 's/<[^>]*>/ /g' -e 's/&amp;/\&/g' -e 's/&middot;/ /g')"

# 1. Long dashes.
if printf '%s' "$body" | grep -n -e '—' -e '–' >/dev/null; then
  err "found a long dash. Use a comma, a colon, or \"to\" for a date range."
  printf '%s\n' "$body" | grep -n -e '—' -e '–' | cut -c1-120 >&2
fi

# 2. Words and claims that were ruled out.
banned='aspiring|eager|passionate|zero downtime|99\.9%|GPT-4o|pgvector|two-node'
hit="$(printf '%s' "$text" | grep -o -i -E "$banned" | sort -u | tr '\n' ' ')"
[ -z "$hit" ] || err "found ruled-out wording: $hit. Remove it or say what was measured."

# 3. Per-entry tech lines.
if printf '%s' "$body" | grep -q -e 'class="tech"' -e '<strong>Tech:'; then
  err "found a \"Tech:\" line. Name the tech inside a bullet or add it to Skills."
fi

# 4. Claim ids.
li_total="$(printf '%s\n' "$body" | grep -c '<li')"
li_with_id="$(printf '%s\n' "$body" | grep -c '<li data-claim="[a-z0-9-]\+"')"
[ "$li_total" = "$li_with_id" ] || err "$((li_total - li_with_id)) bullet(s) have no data-claim id. Give each bullet an id and a row in the ledger."
ids="$(printf '%s\n' "$body" | grep -o 'data-claim="[^"]*"' | sed -e 's/^data-claim="//' -e 's/"$//')"
dupes="$(printf '%s\n' "$ids" | sort | uniq -d | tr '\n' ' ')"
[ -z "$dupes" ] || err "claim id used more than once: $dupes. Each statement needs its own id."
[ -n "$ids" ] || err "no data-claim ids found. Every statement on the page needs one."

# 5. Keywords that must stay findable.
if [ -f "$keywords" ]; then
  missing=""
  while IFS= read -r kw; do
    case "$kw" in ''|'#'*) continue ;; esac
    printf '%s' "$text" | grep -q -F -- "$kw" || missing="$missing$kw, "
  done < "$keywords"
  [ -z "$missing" ] || err "keyword(s) no longer on the page: ${missing%, }. Put each back in a bullet or in Skills, or remove it from resume/keywords.txt if it should go."
else
  err "resume/keywords.txt is missing."
fi

# 6. Word budget.
words="$(printf '%s' "$text" | wc -w)"
[ "$words" -le "$max_words" ] || err "$words words, and the budget is $max_words. Cut text; do not shrink the type."

# 7. The private ledger, when this machine has it.
if [ -f "$ledger" ]; then
  for id in $ids; do
    cleared="$(awk -F'|' -v id="$id" '{ k=$2; gsub(/^[ \t]+|[ \t]+$/, "", k); if (k == id) { c=$3; gsub(/^[ \t]+|[ \t]+$/, "", c); print c; exit } }' "$ledger")"
    if [ -z "$cleared" ]; then
      err "claim \"$id\" has no row in the ledger. Add its source and whether it is cleared."
    elif [ "$cleared" != "yes" ]; then
      err "claim \"$id\" is marked \"$cleared\" in the ledger, not \"yes\". Clear it or take it off the page."
    fi
  done
else
  echo "resume check: ledger not on this machine, skipped the ledger check." >&2
fi

if [ "$fail" = 0 ]; then
  echo "resume check: ok ($words words, $(printf '%s\n' "$ids" | wc -l) claims)"
fi
exit "$fail"
