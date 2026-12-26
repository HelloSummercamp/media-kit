#!/bin/sh
# See-through frames to three videos. sh motion/teens3d/export-clear.sh <frames folder> <sound.wav> <output name without ending>
# The curve brings the letters back to brand ink: with no set around them, more light reaches them. Editing files stay under GitHub's 100 MB.
set -e
I="-framerate 30 -i $1/f%04d.png -i $2"; C="-colorspace bt709 -color_primaries bt709 -color_trc bt709"; Q="format=gbrap,curves=all='0/0 0.12/0.035 0.23/0.12 0.5/0.47 1/1'"; V=scale=out_color_matrix=bt709:out_range=tv
ffmpeg -y -v error $I -vf "$Q,$V" -c:v prores_ks -profile:v 4444 -alpha_bits 8 -qscale:v 11 -pix_fmt yuva444p10le -vendor apl0 $C -c:a pcm_s16le -shortest $3-editing.mov
ffmpeg -y -v error $I -vf "$Q,$V,format=bgra" -c:v hevc_videotoolbox -alpha_quality 0.9 -q:v 70 -tag:v hvc1 $C -c:a aac -b:a 256k -shortest $3-phone.mov
ffmpeg -y -v error $I -vf "$Q,$V" -c:v libvpx-vp9 -pix_fmt yuva420p -crf 20 -b:v 0 -row-mt 1 -auto-alt-ref 0 $C -c:a libopus -b:a 160k -shortest $3-web.webm
