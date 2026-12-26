#!/bin/sh
# Rebuilds the 3D teens logo, both sizes. Needs Blender 5, bun, uv and ffmpeg. Run from the repo's top folder:
#   sh motion/teens3d/make.sh [intro|loop] [violet|clear]
# Finished files land in out/logo3d. Look at them, then copy them into summercamp-media-kit/07-clips/logo-intro.
set -e
P=${1:-intro}; B=${2:-violet}; D=out/logo3d; H=motion/teens3d; mkdir -p $D
bun -e "import {teens} from './logos.mjs'; await Bun.write('$D/stack.svg', teens['teens-stacked-on-violet'])"
WORD=$(bun -e "import {TEENS} from './logos.mjs'; console.log(JSON.stringify(TEENS.letters.map((l) => l.d)))") uv run -q --with skia-pathops $H/shapes.py $D/stack.svg
S=$D/sound.wav; X=""; N=teens-logo
if [ $P = loop ]; then bun $H/sound.mjs loop; S=$D/sound-loop.wav; X=-loop; N=teens-logo-loop; else bun $H/sound.mjs; fi
if [ $B = clear ]; then X=$X-clear; N=$N-see-through; fi
C="-colorspace bt709 -color_primaries bt709 -color_trc bt709"; V=scale=out_color_matrix=bt709:out_range=tv
for f in wide story; do
  [ $f = wide ] && n=16x9 || n=9x16
  F=$f$X; blender -b -P $H/scene.py -- $f $D $P $B > $D/$F.log 2>&1
  blender -b $D/$F.blend -P $H/render.py -- $D/$F 100 96 all >> $D/$F.log 2>&1
  bun $H/check.mjs $F
  if [ $B = clear ]; then I="-framerate 30 -i $D/$F/f%04d.png -i $S"
    ffmpeg -y -v error $I -vf $V -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le -vendor apl0 $C -c:a pcm_s16le -shortest $D/$N-$n-editing.mov
    ffmpeg -y -v error $I -vf $V,format=bgra -c:v hevc_videotoolbox -alpha_quality 0.9 -q:v 70 -tag:v hvc1 $C -c:a aac -b:a 256k -shortest $D/$N-$n-phone.mov
    ffmpeg -y -v error $I -vf $V -c:v libvpx-vp9 -pix_fmt yuva420p -crf 20 -b:v 0 -row-mt 1 -auto-alt-ref 0 $C -c:a libopus -b:a 160k -shortest $D/$N-$n-web.webm
  else ffmpeg -y -v error -framerate 30 -i $D/$F/f%04d.jpg -i $S -vf scale=in_range=full:out_range=tv:out_color_matrix=bt709 -c:v libx264 -preset slow -crf 15 -pix_fmt yuv420p $C -c:a aac -b:a 256k -shortest -movflags +faststart $D/$N-$n.mp4
  fi
  echo "$N-$n done"
done
