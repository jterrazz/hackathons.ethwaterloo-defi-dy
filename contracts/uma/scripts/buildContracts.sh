#!/bin/bash
set -e

cd core
rm -rf ./build
"$(npm root)/.bin"/truffle compile
"$(npm root)/.bin"/apply-registry
echo "Done building contracts"
