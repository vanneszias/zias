#!/bin/bash
# bash films/encode.sh <set>... : turns films/out/<set>.mkv into what the site
# serves. Three sizes: `wide` for sharp screens, `desk` for the others and
# `phone`, the middle of the picture, as much as a phone shows. Each in AV1, and
# in HEVC for the Macs and iPhones that can't play AV1.
set -e
cd "$(dirname "$0")/.."
make() { # size, filter, quality of AV1, quality of HEVC
  local pixels="$2:flags=lanczos,format=yuv420p10le"
  ffmpeg -v error -y -i "$in" -vf "$pixels" -c:v libsvtav1 -preset 3 -crf "$3" \
    -g 300 -svtav1-params tune=0 -movflags +faststart "$to/film.$1.av1.mp4" 2>/dev/null
  ffmpeg -v error -y -i "$in" -vf "$pixels" -c:v libx265 -preset slow -crf "$4" \
    -x265-params log-level=none:keyint=300 -tag:v hvc1 -movflags +faststart "$to/film.$1.hevc.mp4"
}
for set in "$@"; do
  in=films/out/$set.mkv
  to=src/work/$set
  if [ "$set" = home ]; then to=src/home; fi
  make wide "scale=2880:-2" 50 31 &
  make desk "scale=1920:-2" 48 30 &
  make phone "crop=ih*1.2:ih,scale=1296:1080" 50 31 &
  wait
  ls -la "$to"/film.*.mp4
done
