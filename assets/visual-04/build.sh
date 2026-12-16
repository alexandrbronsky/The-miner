#!/bin/bash
set -eu
cd "$(dirname "$0")"
clip(){
 ffmpeg -loglevel error -y -i "../../assets/symbols/$1.mp4" -an -filter_complex_threads 3 -filter_complex "[0:v]crop=$2,scale=768:480:force_original_aspect_ratio=decrease:force_divisible_by=2:flags=lanczos,pad=768:480:(ow-iw)/2:(oh-ih)/2:color=0x100d0c,setsar=1,format=yuv444p[p];color=c=0x100d0c:s=768x480:r=30,format=yuv444p[bg];nullsrc=s=768x480:r=30:d=0.03,format=yuv444p,geq=lum='255*clip((min(X,767-X)+min(Y,479-Y)-66)/31,0,1)*clip(min(X,767-X)/18,0,1)',extractplanes=y,split=3[a][b][c];[a][b][c]mergeplanes=0x001020:yuv444p,loop=loop=104:size=1:start=0,setpts=N/30/TB[m];[bg][p][m]maskedmerge,format=yuv420p[out]" -map "[out]" -frames:v 105 -c:v libx264 -crf 15 -threads 4 -pix_fmt yuv420p -movflags +faststart "$3.mp4"
 ffmpeg -loglevel error -y -i "$3.mp4" -frames:v 1 "$3.png"
}
clip wild 760:470:132:188 wild
clip unique-wild 880:534:72:146 unique
clip scatter-v3 900:560:62:112 scatter
clip vault-key-35 936:610:44:198 key
cp ../../assets/visual-03/scene-1280.png board.png
cp ../../assets/visual-02/windows-1280.png windows.png
