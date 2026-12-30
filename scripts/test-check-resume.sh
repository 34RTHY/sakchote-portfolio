#!/bin/bash
# Proves that every check in check-resume.sh can fail.
# It breaks a copy of the resume in one way at a time and expects a refusal,
# then expects the untouched resume to pass.

set -uo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
check="$root/scripts/check-resume.sh"
src="$root/resume/resume.html"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

# A ledger that clears every claim on the page, so the cases below do not
# depend on the private one.
good_ledger="$tmp/ledger.md"
{
  echo "| id | cleared | source |"
  echo "|---|---|---|"
  grep -o 'data-claim="[^"]*"' "$src" | sed -e 's/^data-claim="//' -e 's/"$//' | while read -r id; do
    echo "| $id | yes | test |"
  done
} > "$good_ledger"

failures=0

# expect_refusal <name> <sed expression> [ledger]
expect_refusal() {
  local name="$1" expr="$2" ledger="${3:-$good_ledger}" copy="$tmp/case.html"
  sed -e "$expr" "$src" > "$copy"
  if cmp -s "$src" "$copy"; then
    echo "FAIL  $name: the edit changed nothing, so the case tests nothing"; failures=$((failures + 1)); return
  fi
  if RESUME_LEDGER="$ledger" "$check" "$copy" >/dev/null 2>&1; then
    echo "FAIL  $name: the broken copy was accepted"; failures=$((failures + 1))
  else
    echo "ok    $name: refused"
  fi
}

expect_refusal "long dash"            's/Sep 2026 to present/Sep 2026 — present/'
expect_refusal "ruled-out word"       's/Backend and platform engineer/Aspiring backend and platform engineer/'
expect_refusal "tech line"            's|<h2>Education</h2>|<p class="tech"><strong>Tech:</strong> Go</p><h2>Education</h2>|'
expect_refusal "bullet without id"    's/<li data-claim="agoda-queue">/<li>/'
expect_refusal "shared claim id"      's/data-claim="agoda-refactor"/data-claim="agoda-queue"/'
expect_refusal "missing keyword"      's/Testcontainers/Test containers/g'
expect_refusal "over the word budget" 's|</body>|<p>one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty</p></body>|'

# Ledger cases: same resume, a ledger that is wrong.
grep -v '^| agoda-rollout ' "$good_ledger" > "$tmp/ledger-missing.md"
sed -e 's/^| culi-lead | yes /| culi-lead | no /' "$good_ledger" > "$tmp/ledger-uncleared.md"
for case in "claim without a ledger row:$tmp/ledger-missing.md" "claim not cleared:$tmp/ledger-uncleared.md"; do
  name="${case%%:*}"; ledger="${case#*:}"
  if RESUME_LEDGER="$ledger" "$check" "$src" >/dev/null 2>&1; then
    echo "FAIL  $name: accepted"; failures=$((failures + 1))
  else
    echo "ok    $name: refused"
  fi
done

if RESUME_LEDGER="$good_ledger" "$check" "$src" >/dev/null 2>&1; then
  echo "ok    untouched resume: accepted"
else
  echo "FAIL  untouched resume: refused"; RESUME_LEDGER="$good_ledger" "$check" "$src"; failures=$((failures + 1))
fi

[ "$failures" = 0 ] || { echo "$failures case(s) failed"; exit 1; }
echo "all cases behaved as expected"
