#!/bin/bash
# build4.sh <episode-name...>  renders eps4/<name>.js -> out4/lumi-w3-<name>.mp4
cd "$(dirname "$0")"
for n in "$@"; do
  cat eps4/_pre.js eps4/_rig.js eps4/$n.js > lumi3/episode.js
  MUSIC=soft node render.js lumi3 out4/lumi-w3-$n.mp4 2>&1 | tail -1
done
