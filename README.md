# Summercamp media

Logos, patterns, pictures, clips, posts and story lines for Summercamp Year 2 and Summercamp Teens (hellosummercamp.com). The finished files are in `summercamp-media-kit/`; everything else here makes them.

Using Claude Code? `CLAUDE.md` is its guide to this folder, and it loads by itself.

## Setup

Needs **bun** and **ffmpeg**. In this folder: `bun install`, then `bunx playwright install chromium`.

## Commands

| Command | Makes |
|---|---|
| `bun kit.mjs [logos\|colours\|patterns\|cutouts\|scenes\|qr]` | Folders 01, 02, 04, 05, 06 and 09 |
| `bun specks.mjs` | Tidies sticker edges. Run it after `kit.mjs cutouts` |
| `bun posts.mjs [name…]` | Posts in 08. Words are at the top of the file |
| `bun clips.mjs [name…]` | Scene clips in 07, plain and with words, from `art/clips` |
| `bun motion/sound.mjs`, `bun motion/sound-teens.mjs` | The soundtracks. Run before rendering |
| `bun motion/render.mjs <piece>` | Logo animations and the loop: `intro-wide`, `intro-story`, `teens-wide`, `teens-story`, `theme-tease`. Add `still 0.5 3.2` to check single moments |
| `bun guide.mjs` | Brand guide PDF and layout guides |
| `bun qrcheck.mjs` | Reads back the QR code on every post |

After any change, open the result and look at it.

## Pictures and clips

AI makes pictures with no words. All wording is typeset in `posts.mjs`.

- The current art was made in **Artlist, in the browser, with the Unlimited switch on**: Nano Banana 2.1 at 1K for pictures, Wan 3.0 at 480p for clips. It's in the Artlist folder "Summercamp Year 2". Never spend credits without asking.
- That Artlist folder also holds rejected first takes. Use the versions in `art/`.
- `art.mjs` has the prompts. `gen.mjs` can make pictures with Gemini instead, but needs a working `GEMINI_API_KEY`.
- This is a Christian camp: no horned animals, nothing devilish or magical, no forehead marks. Ask before inventing a mascot.

## Approved facts

Checked against the website in December 2026. If the website changes, the website is right.

- **Contact:** hellosummercamp.com, hello@hellosummercamp.com. No phone numbers.
- **Kids:** Year 2 is coming, dates soon. Four days of fun: games, songs, skits, food. The theme is a secret (last year: Superheroes). "Add your kids now and we'll text you the day registration opens."
- **Teens:** ages 15–18, 10th standard completed. Summer 2027, six days, residential. Hardware, software, music, movies. AI in every track, real users, showcase day, chores.
- **Not decided, so never print:** kids dates, any price, the Year 2 theme, the teens week.
- **AI-made or drawn people** are never called our campers. Real children's photos need their parents' permission.
