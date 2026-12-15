#!/bin/bash
set -eu
cd "$(dirname "$0")"
mkdir -p cache output
for name in main mine; do
 for width in 1280 1920 3840; do
  vf="format=rgb24"
  if [ "$width" = 3840 ]; then vf='scale=3840:2160:flags=spline+accurate_rnd,format=yuv444p,unsharp=5:5:0.32:3:3:0,format=rgb24'; fi
  if [ "$width" = 1920 ]; then vf='scale=1920:1080:flags=spline+accurate_rnd,format=yuv444p,unsharp=5:5:0.22:3:3:0,format=rgb24'; fi
  ffmpeg -loglevel error -y -i src/$name.jpg -vf "$vf" -frames:v 1 cache/$name$width.png
 done
done
python check.py
