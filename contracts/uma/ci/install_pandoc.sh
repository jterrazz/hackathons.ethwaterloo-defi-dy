#!/usr/bin/env bash
set -euo pipefail

version=3.15
case "$(uname -m)" in
  x86_64) arch=amd64; digest=b1b952cf00581713d9141f571b1855bc40fc766061ea97e51bba6f48efa0ddac ;;
  aarch64) arch=arm64; digest=715e5137b7594c243c4f5462ebae6d62d9d3f5bfa826f4ae833ade5e40a07052 ;;
  *) echo "Unsupported Pandoc architecture" >&2; exit 1 ;;
esac
prefix="$HOME/.local/pandoc-$version"
archive="$(mktemp)"
trap 'rm -f "$archive"' EXIT
curl -fsSL --retry 3 "https://github.com/jgm/pandoc/releases/download/$version/pandoc-$version-linux-$arch.tar.gz" -o "$archive"
printf '%s  %s\n' "$digest" "$archive" | sha256sum --check
mkdir -p "$prefix"
tar -xzf "$archive" --strip-components=1 -C "$prefix" "pandoc-$version/bin/pandoc"
"$prefix/bin/pandoc" --version
printf "export PATH=%q:\$PATH\n" "$prefix/bin" >> "${BASH_ENV:?CircleCI requires BASH_ENV}"
