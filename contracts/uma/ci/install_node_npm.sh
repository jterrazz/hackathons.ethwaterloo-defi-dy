#!/usr/bin/env bash
# CircleCI toolbox images do not include the application toolchain.
set -euo pipefail

version=24.24.0
case "$(uname -m)" in
  x86_64) arch=x64; digest=e18f625c59096773a08eabc889e41a9b44a265478ca3ad36441b66f8216dde17 ;;
  aarch64) arch=arm64; digest=1d72b6c0f94bed300f455af7a57c373b1b899cf6768c51176b336a200db5de31 ;;
  *) echo "Unsupported Node.js architecture" >&2; exit 1 ;;
esac
prefix="$HOME/.local/node-v$version"
archive="$(mktemp)"
trap 'rm -f "$archive"' EXIT
curl -fsSL "https://nodejs.org/dist/v$version/node-v$version-linux-$arch.tar.xz" -o "$archive"
printf '%s  %s\n' "$digest" "$archive" | sha256sum --check
mkdir -p "$prefix"
tar -xJf "$archive" --strip-components=1 -C "$prefix"
export PATH="$prefix/bin:$PATH"
npm install --prefix "$prefix" --global --ignore-scripts yarn@1.22.22
printf 'export PATH=%q:$PATH\n' "$prefix/bin" >> "${BASH_ENV:?CircleCI requires BASH_ENV}"
