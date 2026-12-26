# Summercamp media

Logos, patterns, pictures, clips, posts and story lines for Summercamp Year 2 and Summercamp Teens (hellosummercamp.com). The finished files are in `summercamp-media-kit/`; everything else here makes them.

Using Claude Code? `CLAUDE.md` is its guide to this folder, and it loads by itself.

## Setup

Needs **bun** and **ffmpeg**. In this folder: `bun install`, then `bunx playwright install chromium`.

## Commands

| Command | Makes |
|---|---|
| `bun kit.mjs [logos\|colours\|patterns\|cutouts\|pieces\|scenes\|qr]` | Folders 01, 02, 04, 05, 06 and 09 |
| `bun specks.mjs` | Tidies sticker edges. Run it after `kit.mjs cutouts` |
| `bun cutouts.mjs [name…]` | Teens cut-outs in 05, from `art/teens-cutouts`. Needs a Mac |
| `bun posts.mjs [name…]` | Posts in 08, plus the wordless teens scenes in 06. Kids words are at the top of the file, teens words are in `teens.mjs` |
| `bun clips.mjs [name…]` | Kids scene clips in 07, plain and with words, from `art/clips` |
| `bun motion/sound.mjs` | The Summercamp intro's soundtrack. Run before rendering |
| `bun motion/render.mjs <piece>` | Everything that moves: `intro-wide`, `intro-story`, `theme-tease`, each teens post by name (`teens-06-chores`) and each wordless teens scene (`scene-chores`). Add `still 0.5 3.2` to check single moments |
| `sh motion/teens3d/make.sh [intro\|loop] [violet\|clear]` | The 3D teens logo animation, both sizes. Needs Blender 5 and uv, and about 35 minutes |
| `bun guide.mjs` | Brand guide PDF and layout guides |
| `bun qrcheck.mjs` | Reads back the QR code on every post |

After any change, open the result and look at it.

## Pictures and clips

AI makes pictures with no words. All wording is typeset in `posts.mjs`.

- The current art was made in **Artlist, in the browser, with the Unlimited switch on**: Nano Banana 2.1 at 1K for pictures, Wan 3.0 at 480p for the kids clips. It's in the Artlist folder "Summercamp Year 2". Never spend credits without asking.
- That Artlist folder also holds rejected first takes. Use the versions in `art/`.
- Teens pictures are shot on a plain grey background, then cut out and turned black and white by `cutouts.mjs`. The prompts are in the kit's `11-templates/art-prompts.md`.
- `art/old-teens-look/` has the first, darker teens pictures. Don't use them.
- `art.mjs` has the kids prompts and the old teens ones. `gen.mjs` can make pictures with Gemini instead, but needs a working `GEMINI_API_KEY`.
- This is a Christian camp: no horned animals, nothing devilish or magical, no forehead marks. Ask before inventing a mascot.

## Approved facts

Checked against the website in December 2026. If the website changes, the website is right.

- **Contact:** hellosummercamp.com, hello@hellosummercamp.com. No phone numbers.
- **Kids:** Year 2 is coming, dates soon. Four days of fun: games, songs, skits, food. The theme is a secret (last year: Superheroes). "Add your kids now and we'll text you the day registration opens."
- **Teens:** ages 14–18. Summer 2027, six days, residential. Hardware, software, music, movies. AI in every track, real users, showcase day, chores.
- **Not decided, so never print:** kids dates, any price, the Year 2 theme, the teens week.
- **AI-made or drawn people** are never called our campers. Real children's photos need their parents' permission.
