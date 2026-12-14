#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -lt 3 ]; then
  echo "Usage: ./scripts/auto-pr.sh <branch-name> <commit-and-pr-title> <file1> [file2 ...]"
  exit 1
fi

BRANCH="$1"
TITLE="$2"
shift 2
FILES=("$@")

BASE_BRANCH="${BASE_BRANCH:-main}"

git fetch origin "$BASE_BRANCH" --quiet || true
git checkout "$BASE_BRANCH"
git pull origin "$BASE_BRANCH" --quiet || true

if git show-ref --verify --quiet "refs/heads/$BRANCH"; then
  git checkout "$BRANCH"
else
  git checkout -b "$BRANCH"
fi

git add "${FILES[@]}"
git commit -m "$TITLE"
git push -u origin "$BRANCH"

if command -v gh >/dev/null 2>&1; then
  gh pr create --base "$BASE_BRANCH" --head "$BRANCH" --title "$TITLE" --body "Automated atomic PR for \`$BRANCH\`." || true
  gh pr merge "$BRANCH" --squash --delete-branch || true
else
  echo "GitHub CLI (gh) not found. Branch '$BRANCH' pushed; open PR manually on GitHub."
fi

git checkout "$BASE_BRANCH"

