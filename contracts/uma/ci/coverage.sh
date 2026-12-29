#!/bin/sh
set -eu

# The Truffle 5 plugin creates its own isolated coverage network.
cd "$1"
"$(npm root)/.bin/truffle" run coverage
