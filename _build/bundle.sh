#!/bin/sh
# Rebuilds the three three.js scenes (needs: npm i three esbuild). Shared code goes into assets/three-*.js so visitors download it once.
cd "$(dirname "$0")/.." && rm -f assets/three-*.js
npx esbuild drum=_build/drum.src.mjs box=_build/box.src.mjs cards=_build/cards.src.mjs --bundle --splitting --minify --format=esm --outdir=assets --chunk-names=three-[hash]
