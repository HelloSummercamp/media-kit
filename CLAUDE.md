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
| `logos.mjs`, `patterns.mjs` | Draw the logos and patterns |
| `kit.mjs` | Writes logos, colours, patterns, stickers, scenes and QR codes into the kit |
| `posts.mjs` | The words and layout of every post. The `posts` list is at the top |
| `clips.mjs` | Turns `art/clips/*.mp4` into plain clips and clips with words |
| `motion/` | Logo animations, the loop and their soundtracks |
| `guide.mjs` | Brand guide PDF and layout guides |
| `art.mjs` | Prompts for the pictures |
| `art/` | Chosen AI pictures and raw clips. Can't be rebuilt exactly, so don't overwrite them |
| `sources/` | Pictures from the website, used as style references |
| `out/` | Scratch files. Ignored by git |

Edited by hand: `03-fonts/`, `08-socials/captions.md`, `10-story-lines/`, `11-templates/art-prompts.md` and the kit's `README.md`. Change everything else in the kit through its script, or the next run will overwrite it.

## Common jobs

**Change a post's words:** edit its entry in `posts.mjs`, run `bun posts.mjs kids-02` (any name prefix), then `bun qrcheck.mjs`. Update `captions.md` if the message changed. If the post has a clip (see `WORDS` in `clips.mjs`), run `bun clips.mjs <clip name>` too.

**Add a post:** copy an entry in `posts.mjs`, give it a new `n`, and add its caption to `captions.md`. `size` shrinks a long headline; `zoom` moves the picture away from the words.

**Change a colour, font or logo:** edit `brand.mjs` or `logos.mjs`, then rebuild everything in this order:

```sh
bun kit.mjs && bun specks.mjs
bun posts.mjs && bun qrcheck.mjs
bun clips.mjs
bun motion/sound.mjs && bun motion/sound-teens.mjs
for p in intro-wide intro-story teens-wide teens-story theme-tease; do bun motion/render.mjs $p; done
bun guide.mjs
```

**Change a logo animation:** check single moments first with `bun motion/render.mjs intro-wide still 0.5 3.2`, then render it. Run the sound scripts first on a fresh clone, because the soundtracks live in `out/`.

## Before you say it's done

1. Open every changed picture and look at it. Check that no words are cut off or sit on a face.
2. For video, look at several moments, and check the length and that it has sound if it should.
3. Run `bun qrcheck.mjs` after any change to posts.
4. Claude can't hear the audio. Ask a person to listen.

## Still undecided

- The Year 2 theme. Ideas are in `10-story-lines/story-lines.md`.
- Names for the six cartoon kids. The ones in the story lines are suggestions only.
