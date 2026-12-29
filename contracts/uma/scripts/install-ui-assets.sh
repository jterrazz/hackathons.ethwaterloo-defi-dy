#!/usr/bin/env bash
# The imported protocol tree omitted the ignored public and SCSS modules directories.
# Only copy assets from the revision matching the two bundled app source trees.
set -euo pipefail

case "${1:-}" in
  sponsor-dapp-v2) directories=(public src/assets/scss/modules) ;;
  voter-dapp) directories=(public) ;;
  *) echo "Expected sponsor-dapp-v2 or voter-dapp" >&2; exit 1 ;;
esac
app="$1"
root="$(cd "$(dirname "$0")/.." && pwd)"
revision=c35323f30fb7bdd86d2aacd1a3b3d38f18354d68
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

git init --quiet "$tmp"
git -C "$tmp" fetch --quiet --depth=1 --no-tags https://github.com/UMAprotocol/protocol.git "$revision"
test "$(git -C "$tmp" rev-parse FETCH_HEAD)" = "$revision"
for dir in "${directories[@]}"; do
  git -C "$tmp" checkout --quiet "$revision" -- "$app/$dir"
  node - "$tmp/$app/$dir" "$root/$app/$dir" <<'NODE'
const { cpSync } = require("node:fs");
const [, , source, target] = process.argv;
cpSync(source, target, { recursive: true, force: false });
NODE
done
