# Summercamp media: guide for Claude Code

This repo makes the media kit for Summercamp Year 2 (kids) and Summercamp Teens. The finished kit is in `summercamp-media-kit/` and is committed, so people can use it without running anything. The scripts rebuild it.

**Read `README.md` first.** It holds the setup, the commands and the approved facts.

## Rules that matter most

- **Facts:** only print what is under "Approved facts" in `README.md`. Never print kids dates, prices, the Year 2 theme, the teens week or phone numbers. If a request needs a fact that isn't there, check hellosummercamp.com or ask.
- **Christian camp:** no horned animals, nothing devilish, magical or occult, no forehead marks. Ask before inventing a mascot.
- **People:** never call AI-made or drawn people "our campers". Don't add photos of real children without their parents' permission.
- **Words:** AI pictures have no text in them. All wording is typeset by the scripts.
- **Money:** never spend Artlist credits without a clear yes. The Unlimited switch works only in the Artlist website, not through its API or connector.
- **Secrets:** API keys go in `.env`, which git ignores.
- **Branch:** `master`. Never create `main`.

## Where things are

| Path | What it is |
|---|---|
| `brand.mjs` | Colours, fonts and the logo letters. Every other script imports it, so change brand values here |
| `teens.mjs` | The teens look, and the words and layout of every teens post |
| `logos.mjs`, `patterns.mjs` | Draw the logos and patterns |
| `kit.mjs` | Writes logos, colours, patterns, stickers, scenes and QR codes into the kit |
| `cutouts.mjs`, `cutout.swift` | Cut teens out of their photos and give them the print look. Mac only |
| `posts.mjs` | Draws every post. The kids words and layout are here |
| `clips.mjs` | Turns `art/clips/*.mp4` into kids clips, plain and with words |
| `motion/` | Logo animations, the loop, soundtracks, and all moving teens posts (`teens-clips.mjs`) |
| `motion/teens3d/` | The 3D teens logo animation, made in Blender. `scene.py` holds the set, the characters and all their acting; `sound.mjs` has the matching sounds; `art/teens-props/` has the headphones and robot car, made with Meshy |
| `guide.mjs` | Brand guide PDF and layout guides |
| `art.mjs` | Prompts for the pictures |
| `art/` | Chosen AI pictures and raw clips. Can't be rebuilt exactly, so don't overwrite them |
| `sources/` | Pictures from the website, used as style references |
| `out/` | Scratch files. Ignored by git |

Edited by hand: `03-fonts/`, `08-socials/captions.md`, `10-story-lines/`, `11-templates/art-prompts.md` and the kit's `README.md`. Change everything else in the kit through its script, or the next run will overwrite it.

## The two looks

Kids are a sunny cartoon. Teens are cut-out photos, tape, squiggles and chat bubbles on bright flat colour. Don't mix them.

Teens rules: headlines are lowercase, two to four words. Chat bubbles carry the joke, tape carries the facts. Jokes are about the situation, never someone's looks, faith, marks or money. The old dark "night studio" look is retired.

## Common jobs

**Change a post's words:** edit its entry in `posts.mjs` (kids) or `teens.mjs` (teens), run `bun posts.mjs kids-02` (any name prefix), then `bun qrcheck.mjs`. Update `captions.md` if the message changed. Then redo its clip: `bun clips.mjs <clip name>` for kids (see `WORDS` in `clips.mjs`), or `bun motion/render.mjs teens-06-chores` for teens.

**Add a post:** copy an entry, give it a new `n`, and add its caption to `captions.md`. Kids: `size` shrinks a long headline; `zoom` moves the picture away from the words. Teens: place each layer by hand, and make sure no bubble or tape covers a face. The number after the text is when it pops in on the moving version.

**Change a colour, font or logo:** edit `brand.mjs` or `logos.mjs`, then rebuild everything in this order:

```sh
bun kit.mjs && bun specks.mjs
bun posts.mjs && bun qrcheck.mjs
bun clips.mjs
bun motion/sound.mjs
for p in intro-wide intro-story theme-tease; do bun motion/render.mjs $p; done
for p in $(bun -e "import { teensPosts as t } from './teens.mjs'; console.log(t.flatMap((p) => [p.n, ...(p.n.includes('questions') ? [] : ['scene-' + p.n.slice(9)])]).join(' '))"); do bun motion/render.mjs $p; done
sh motion/teens3d/make.sh   # slow: 3D render
bun guide.mjs
```

**Change the 3D teens logo:** edit the times and moves in `pose()` (or `lpose()` for the loop) in `scene.py`, and the same times in `sound.mjs`. Draft before the full render: `blender -b -P motion/teens3d/scene.py -- wide out/logo3d`, then `blender -b out/logo3d/wide.blend -P motion/teens3d/render.py -- out/logo3d/draft 25 10 every:3`. The tiles are characters through movement only: no faces, no added words. t is the gymnast, the first e rolls, the second e loves its headphones, n arrives by robot car, s is always late. A long render once turned the letters flat black halfway, so always run `bun motion/teens3d/check.mjs`. Meshy costs credits: ask before using `meshy.mjs`.

**Change the Summercamp intro:** check single moments first with `bun motion/render.mjs intro-wide still 0.5 3.2`, then render it. Run the sound scripts first on a fresh clone, because the soundtracks live in `out/`.

## Before you say it's done

1. Open every changed picture and look at it. Check that no words are cut off or sit on a face.
2. For video, look at several moments, and check the length and that it has sound if it should.
3. Run `bun qrcheck.mjs` after any change to posts.
4. Claude can't hear the audio. Ask a person to listen.

## Still undecided

- The Year 2 theme. Ideas are in `10-story-lines/story-lines.md`.
- Names for the six cartoon kids. The ones in the story lines are suggestions only.
