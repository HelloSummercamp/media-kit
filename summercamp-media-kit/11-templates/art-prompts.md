# Making new pictures and clips

The pictures were made with Nano Banana 2.1 at 1K, and the kids clips with Wan 3.0 at 480p, both in Artlist. With the **Unlimited** switch on, those settings cost no credits. If the button shows a credit price instead of ∞, stop and check the settings: Artlist goes back to a paid model each time you choose Generate Video.

**Never ask for words in a picture.** Make it text-free, then add the words in Canva or HTML.

## 1. Attach a reference
Use one scene from `06-scenes` for the same group, kids or teens.

## 2. Paste the style

**Kids**

> Cheerful 2D cartoon illustration matching the attached reference exactly: bold dark navy (#1B1B2F) ink outlines, flat bright colours with one simple shadow tone, big smiles, rounded shapes. South Indian children aged 7 to 12 with varied warm brown skin tones, modest everyday summer clothes (T-shirts, shorts, frocks, sandals). Palette: coral #FF6B4A, grass green #2EAD6B, sky blue #6FB7F2, sunny yellow #FFD43B, cream #FFF8EC. STRICT: no text, letters, numbers, logos, signs, watermarks, borders or frames anywhere, including on clothes, books, screens, flags and boxes. No horned animals or horns, no skulls, no magic, no occult symbols. This is for a Christian camp in Kotagiri in the Nilgiri hills of Tamil Nadu, India. Hands have five fingers.

**Teens**

Teens pictures are cut out afterwards, so the background must be plain. No reference needed. Use a square picture.

> Bright, happy studio photograph, crisp even daylight, sharp focus, high detail. [Who is there and what funny or excited thing they are doing.] Modest everyday clothes in plain colours. Close together, full bodies from head to shoes, everyone and everything fully inside the frame with space around them. Perfectly plain, flat, evenly lit light grey background, nothing else in the picture. No text, letters, numbers or logos anywhere, including on clothes. No forehead marks. Hands have five fingers. Two arms and two legs each.

Start with "South Indian teenagers aged 14 to 18". Big reactions work best: laughing, jumping, panicking, cheering. To get the black-and-white look, save the picture in `art/teens-cutouts` and run `bun cutouts.mjs`, or use Canva's background remover and a black-and-white filter.

Say what the hair looks like and ask for "no forehead marks". Asking for "bare foreheads" gave us bald people.

## 3. Add the scene and leave room for words (kids)

> Keep the top 50% of the frame simple and uncluttered with nothing important in it, because words go there. All people and objects sit in the lower half.

## 4. Turn it into a clip

Use the picture as the start frame.

- Kids: "2D cartoon animation, same drawing style, locked-off camera. [What moves.] No new people or objects, no text, no camera movement."
- Teens: no AI video needed. The cut-outs are moved like stop motion by `motion/render.mjs`.

## 5. Check it

Zoom in on every face and hand. Look for stray letters, extra fingers, forehead marks, horns on animals and anything that looks like magic. If you see any, make it again.

## Scene prompts

These are the starting prompts. A few were reworded slightly while making the final pictures.

**kids-arrival:** Five children with backpacks and rolled mats run out of a small yellow hill bus onto a grassy camp field, arms up. Tea-garden hills and big plain blue sky above. Composition: keep the top 50% of the frame simple and uncluttered with nothing important in it, because words go there. All people and objects sit in the lower half.

**kids-games:** Children in blue, green and red team bandanas in a tug of war on a grassy field, laughing and leaning back, one tumbling over. Plain sunny yellow sky with soft pale rays above. Composition: keep the top 50% of the frame simple and uncluttered with nothing important in it, because words go there. All people and objects sit in the lower half.

**kids-songs:** Four children sing together: one plays a ukulele, one a small Indian drum, one a tambourine, one claps. Colourful music notes float close around them. Plain coral-orange background above. Composition: keep the top 50% of the frame simple and uncluttered with nothing important in it, because words go there. All people and objects sit in the lower half.

**kids-skits:** Children perform a funny skit on a small wooden stage: one wears a paper crown and a bedsheet robe, one is in a fluffy woolly lamb hood with soft round ears, one rows a cardboard boat. Red curtains at the far left and right edges, plain sky-blue backdrop above. Composition: keep the top 50% of the frame simple and uncluttered with nothing important in it, because words go there. All people and objects sit in the lower half.

**kids-food:** Children sit in a row on a mat eating a South Indian meal of rice, sambar, poriyal and appalam off banana leaves, grinning, one reaching for more. Plain grass-green background above. Composition: keep the top 50% of the frame simple and uncluttered with nothing important in it, because words go there. All people and objects sit in the lower half.

**kids-story:** Evening story time: a friendly young adult leader with an open plain-covered Bible sits with six children on mats around a warm glowing lantern, all listening closely. Hill silhouettes, and a calm deep navy-blue starry sky above. Composition: keep the top 50% of the frame simple and uncluttered with nothing important in it, because words go there. All people and objects sit in the lower half.

**kids-mystery:** Children crowd around one huge closed cardboard box with a big yellow ribbon and lean in to listen and peek, wide-eyed and excited. Warm golden light leaks from under the lid. Plain sky-blue background above. Composition: keep the top 50% of the frame simple and uncluttered with nothing important in it, because words go there. All people and objects sit in the lower half.

**kids-kites:** Children run up a green hill flying colourful diamond kites, tents and bunting behind them, tea-garden hills in the distance, small puffy clouds. Composition: keep the top 50% of the frame simple and uncluttered with nothing important in it, because words go there. All people and objects sit in the lower half.

**kids-cast:** The six children from the first reference, same faces, hair and clothes colours, each drawn separately full body in one row, each in a different cheerful pose: waving hello, jumping, pointing up, holding a flag, cheering with both arms up, giving a thumbs up. The girl in the red frock wears coral-orange instead. Each has a thick white die-cut sticker edge, on a perfectly flat, uniform pure magenta #FF00FF background with no shadows, gradients or texture. Leave wide magenta gaps between items so none touch or overlap. No magenta or pink inside the items.

**kids-stickers:** Sticker sheet of exactly 12 separate objects in a neat grid of 4 columns and 3 rows, same sticker style as the references, each with a thick white die-cut edge: orange tent, glowing lantern, green backpack, diamond kite, yellow school bus, whistle on a cord, wrapped gift box, closed Bible with a plain white cross on its cover, steaming tumbler of tea, blue water balloon, red megaphone, green hill with sunrise. on a perfectly flat, uniform pure magenta #FF00FF background with no shadows, gradients or texture. Leave wide magenta gaps between items so none touch or overlap. No magenta or pink inside the items.

**teens hardware:** Two teenagers, a girl with a ponytail and a boy with short curly hair, cheering with open mouths because the small wheeled robot car they built has just started moving on the table. She throws both fists up, he points in disbelief.

**teens software:** Two teenagers side by side at a white table with one open laptop, laughing hard and doing a high five above it. A girl with short wavy hair and glasses, a boy with a neat side parting. The laptop is seen from the back with a plain lid.

**teens music:** A band of three: a girl with long loose hair singing at full volume into a handheld microphone, a boy laughing while strumming an acoustic guitar with one knee up, a boy with glasses hitting two drumsticks together over his head.

**teens movies:** A playful film crew of three: a girl with a plait crouching low, filming with a phone on a gimbal; a tall boy on tiptoe holding a long boom microphone; a boy in the middle striking a silly, over-dramatic hero pose.

**teens chores:** Three teenagers washing steel plates and cracking up: a boy with soap suds on his head, a girl holding a plate like a shield while she blows foam off her palm, a boy balancing a wobbly stack of plates with a panicked grin. A steel basin of foam in front.

**teens showcase:** A teenage girl holds up the robot car she built like a trophy while her mother in a cotton saree claps, her father takes a photo on his phone, and her little brother jumps to reach it.

**teens jump:** Four teenagers, two girls and two boys, caught mid-air in one big messy jump, with a guitar, a closed laptop, a small robot car and a phone on a gimbal.

**teens sleep:** One teenage boy with very messy bed hair, fast asleep standing up, hugging a big white pillow, wrapped in a checked blanket, wearing odd socks.

**teens-stickers:** Sticker sheet of exactly 12 separate objects in a neat grid of 4 columns and 3 rows, each with a thick off-white die-cut edge: desktop 3D printer, small wheeled robot, soldering iron, laptop, smartphone, microchip, acoustic guitar, studio microphone, headphones, clapperboard, phone on a gimbal, wrench crossed with a screwdriver. on a perfectly flat, uniform pure magenta #FF00FF background with no shadows, gradients or texture. Leave wide magenta gaps between items so none touch or overlap. No magenta or pink inside the items.
