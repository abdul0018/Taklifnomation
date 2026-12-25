---
name: promo-reel
description: Make vertical (9:16) promo reels in Remotion. Style A (`PromoReel`) is a 30-second reel in the style of the "Izohda LINK deb yozib qoldiring" reference reel. Style B (`ChecklistReel`) is a 10-second "handwritten checklist" reel: a paper sheet with a serif title and a list of 3D pill icons, where a red pen writes each answer and then the brand. Use Style B for "best time to… / daily plan / list"-type reels. Style C (`HabitsReel`) edits the user's own talking-head video into an "N habits" reel: a glowing pill hook, a pin board of numbered cards the camera flies between, product clips, and a CTA pill that types the comment keyword. Use Style C when the user sends their own recording plus a reference edit to copy. Style D (`StoryReel`) is a narrated story drawn as white line-art stick figures on charcoal with orange accents. It draws on stroke by stroke in time with a TTS or recorded voiceover, and ends on a title card plus a speech bubble. Use Style D when the user gives a story script. Style E (`IllustratedReel`) tells a story with flat vector illustrations (teal palette, warm light) drawn in code. It adds parallax and a slow push-in, soft dissolves, a logo on top, and karaoke subtitles in a dark lower third. Use Style E when the reference is an illustrated narrated explainer. Style F (`FurnitureReel`) edits real product footage (furniture, interiors, retail) with 3D kinetic typography, whip and zoom-blur cuts on the beat, tracked callouts, colour swatches, a warm grade, an original music bed and a location-pin CTA. Style G (`ResourcesReel`) is a talking-head "resources by level" reel: the speaker points left or right and a resource icon pops on that side, with a section word per skill. The footage stays ungraded. Style H (`ScoreTableReel`) is an "8+ resource table" over a talking head: a row glows when the speaker names its skill, and the resource pops into the third column. Style I (`LadderReel`) is a "level ladder" talking head: the left hand brings up a score card, the right hand the resource for that level, and the reel ends on a hero resource reveal. Style J (`TiersReel`) is a YOMON / YAXSHI / AJOYIB tier reel: blurred app cards snap sharp as each tier is named. Style K (`CaptionsReel`) adds captions only to an already-cut clip: a punchline hook, popping stroke captions, a word-chain of chips that collapses into a punchline title. The footage and audio stay untouched. Style L (`PhoneMockReel`) puts a screen recording in a white phone mockup over a blurred still, with a glide-in and a URL end card. ffmpeg composites the recording pixel-exact between two Remotion layers. Style M (`InvitationReel`) is an animated wedding e-invitation (video taklifnoma): an arched photo with script names, then a monogram wreath with the date, venue and family, with line-art florals drawing on and a beige-and-gold paper look. Style N (`MarbleInviteReel`) is a marble wedding e-invitation: black-and-gold roses drawn in code, a wreath monogram, then a pan to an arched gold card with the details and rings. Style O (`PaintedInviteReel`) is a painterly-illustration wedding invitation: a push-in on the art with drifting painted cosmos, then a tilt up into the (extended) sky for the details. Style P (`IslamicInviteReel`) puts the user's faceless clip inside a gold mihrab arch on a navy girih card, with a gold Bismillah, crescent and details. Style Q (`CinemaInviteReel`) is a cinematic minimalist invitation for a dark clip: a near-black page, champagne type, the clip in a hairline window, and the user's music timed to the reveals. Its "wow" variant (`GrandInviteReel`) plays the clip inside giant gold Bodoni names before revealing it. Style J3 (`CorkTiersReel`) hangs the tier cards on a cork board from clothespins. Style J2 (`PaperTiersReel`) restyles the tiers as taped paper index cards with marker labels, stuck-on logos and pen ticks and crosses. Style S (`AngryBoardReel`) is an "angry teacher" cream whiteboard explainer: a shouting TTS voice, a marker writing red/blue/grey lines, code-drawn doodles and an angry mascot that shakes on the punch lines. Style H2 (`LevelBoardReel`) is a locked "IELTS LEVEL UP" staircase whose scores unlock only after they're spoken. Style T (`AppRevealReel`) is a meme hook clip followed by app logos spinning in on black, with a 💀/🤯 reaction, a description box and a grey-out. Style U (`AestheticListReel`) restyles a letterboxed list edit as a cream serif "journal" page with a list card that writes in item by item. Style A2 (`VoxQuizReel`) is the user's "VOX style" (Style A look) animated word by word to a clip's audio as an A/B quiz with viral SFX. Style V (`EssentialsReel`) is a beige "N essentials I actually use ♥" infographic board: a 2×2 grid of numbered items with curved arrows and app tiles that pop as they're named. Style W (`NotesReel`) is a hand-written study-notes page (ruled paper, marker title, coloured hand-drawn boxes, ✓/✗ stamps) animated in sync with a clip's audio. Style R (`RankReel`) is a top-5 countdown ranking bar: app logos pop big, then drop into numbered green→red slots. The style uses an orange hero shot with year-tag pills, kinetic word-by-word text, full-bleed photo beats with a "KOMPUTER"-style punch word, an off-white grid board with a browser mockup, a screen-recording demo, and a comment-bait "LINK" ending. Use when the user asks for "this type of video", "the LINK video", a promo or Instagram/TikTok reel, or a Remotion video for a product or site.
---

# Promo reel (orange hero / grid board / "LINK" CTA)

A ready Remotion project lives in `template/` next to this file. Copy it, swap the assets and text in `props.json`, then render. Don't rebuild the components from scratch.

## 1. The reference, measured

Source: `Izohda “LINK” deb yozib qoldiring. Sayt havolasini yuboramiz.mp4`. It is 720x1280 at 30 fps, 29.8 s long, with voiceover over light music. The beat times below come from scene-cut detection.

| # | Time (s) | Beat | What happens |
|---|---|---|---|
| 1 | 0.0-4.9 | **hero** | Orange gradient (deep `#D9400B` top-left to `#FF8A00` bottom). A transparent cut-out of 3 students sits in the lower 70%. The camera **pushes in** on the middle person while a white pill tag "2009" pops over their head (0.2 s). The camera **pans left** as "2010" pops (1.2 s), then **pans right** as "2011" pops (1.9 s), then **pulls back** to the wide shot. At 3.1 s, "**BU VIDEO**" (white, weight 900) builds word by word and the italic *"sizlar uchun"* appears under it. |
| 2 | 4.9-6.77 | **caption** | Photo: exam on paper in a classroom, with a slow zoom. An orange label box at the top left grows word by word: "endi milliy sertifikat testlari". Under it a big white "Qog‘ozda" appears, and "emas" **slides in from the lower right**. The beat ends with a **warm light-leak flash**, which is the only transition in the video. |
| 3 | 6.77-8.47 | **punch** | The same room, now with laptops. A huge orange "**KOMPUTER**" pops in (scale 1.4 to 1 with blur), and white "formatida olinadi" sits under it. |
| 4-6 | 8.47-13.27 | **b-roll** ×3 | No text. Hard cuts: a wide shot (1.8 s), a worried close-up (1.7 s), the teacher watching (1.3 s). Each shot zooms slowly. |
| 7 | 13.27-17.77 | **board** | Off-white `#F7F7F5` board with a faint 72 px grid. The orange headline "Kelayotgan oylarda" builds word by word, then the black sub "imtihonga kiradigan bo‘lsangiz" (0.7 s). A dark **browser mockup** of the site (colour cards: IELTS / SAT / Milliy sertifikat / Multi Level) springs in from a dot, tilted about 2° (2.4 s). |
| 8 | 17.77-25.57 | **demo** | Phone footage of a laptop using the real site. |
| 9 | 25.57-29.77 | **cta** | Grid board. "SAYT HAVOLASINI" (ink, 800, caps) appears word by word, then *"olmoqchi bo‘lsangiz"* letter by letter (0.45 s). A small orange spark burst follows, then **“LINK”** (huge, orange) goes from **thin and widely spaced to heavy and tight** (1.9 s). |

**Style rules**
- **Text never appears all at once.** Words drop in from about 0.45 em above with fade, blur 10 px to 0 and scale 0.88 to 1, staggered 5-10 frames apart. Italic sublines go letter by letter.
- **Palette:** orange `#FF6B12`, ink `#1B1B1B`, board `#F7F7F5`, and white on photos. Nothing else.
- **Font:** Inter Tight, a geometric grotesk. Headlines use 800/900 with tight tracking (-0.03 em). Sublines use italic 500. The template bundles the font, so renders need no network.
- **Layout:** text sits in the top third, centred. Only the caption beat is left-aligned.
- **Cuts:** hard cuts everywhere, except the one light-leak flash out of the caption beat. Every photo or clip gets a 1 to 1.08 zoom.
- **Voiceover** speaks the on-screen text. Each word should land as it is spoken.
- **Post caption pattern:** `Izohda “LINK” deb yozib qoldiring. Sayt havolasini yuboramiz.`

## 2. Workflow when the user asks for one

1. **Collect the inputs.** Ask only for what is missing:
   - the topic or product and the script lines (or write them from the topic);
   - the CTA keyword (default `LINK`);
   - the assets: a hero cut-out PNG with a transparent background, 2-6 photos or clips, a site screenshot for the mockup, an optional screen recording, an optional voiceover and music.

   Write Uzbek in Latin script with the proper apostrophes (o‘, g‘, bo‘lsangiz). Write the script in the user's language.
2. **Assets.** If the user wants to generate the scenes themselves, give them per-scene prompts from `asset-prompts.md`, fitted to their script: a photo prompt for photo scenes, and a start-frame plus motion prompt for video scenes. Then wait for their files. If there are no assets, either generate images with an available image tool (the hero needs a background-removed cut-out; Higgsfield `remove_background` works), or run `scripts/placeholders.sh` to get stand-ins and say so.
   **Reusing an existing reel's footage** (when the user owns it):
   - Find clean frames by tiling candidates with ffmpeg. Text is often baked in from the first frame of a shot, so check every one.
   - Erase small baked-in bits with `delogo`.
   - Cut shots out as clips with `-ss/-to`, scaled to 1080x1920. Stretch a clip that is too short with `setpts=1.5*PTS,minterpolate=fps=30:mi_mode=blend`.
   - Crop around baked-in text when the clean part is big enough.
   - For a full-frame hero still, set the hero `fit: "cover"`.
   - Extract the soundtrack with `-vn` and use it as `voiceover`. If you do, keep the reference beat timings.
3. **Plan the beats.** Show a timing table like the one above, fitted to their script, before building.
4. **Scaffold the project:**
   ```bash
   cp -r .claude/skills/promo-reel/template <workdir>/promo-reel && cd <workdir>/promo-reel
   npm i
   cp props.example.json props.json   # then edit text, durations, asset names
   # put assets in public/ (or run ./scripts/placeholders.sh for stand-ins)
   npx tsc --noEmit
   ```
5. **Check stills before the full render.** Render one frame inside each beat:
   `npx remotion still PromoReel out/f.png --frame=N --props=props.json --scale=0.5`.
   Then Read each PNG. Fix tag positions over the heads, text that overflows or wraps into 3 or more lines, and legibility on bright photos.
6. **Render:**
   `npx remotion render PromoReel out/promo.mp4 --props=props.json --codec=h264 --crf=18`.
   Verify the output with `ffprobe` and a contact sheet:
   `ffmpeg -i out/promo.mp4 -vf "fps=2,scale=180:-1,tile=10x6" -frames:v 1 sheet.png`.
   Look at the sheet. Send the mp4 with SendUserFile, together with the suggested post caption.
7. **Sandbox notes (cloud containers):**
   - Remotion's own Chrome download may be blocked. Pass `--browser-executable=/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell`. If that path is missing, `ls /opt/pw-browsers` to find the current one.
   - Headless Chrome does not trust the sandbox proxy's certificate, so anything the page fetches over HTTPS fails (`ERR_CERT_AUTHORITY_INVALID`). Keep every asset local in `public/`. This is why the font comes from `@fontsource-variable/inter-tight` and not `@remotion/google-fonts`.
   - If npm is blocked, zip the project and send it with these instructions: `npm i && npx remotion studio`.

## 3. Template map

```
template/
  package.json          remotion + @remotion/cli pinned to the same version, bundled Inter Tight
  remotion.config.ts
  props.example.json    the reference reel as data, with the measured timings
  scripts/placeholders.sh   stand-in assets in public/ (never overwrites)
  src/index.ts, Root.tsx    composition "PromoReel", 1080x1920 at 30 fps; duration = sum of beats
  src/kit.tsx           style primitives: Media (Ken Burns), WordReveal, CharReveal,
                        HighlightCaption, YearTag, GridBoard, BrowserMockup, Sparks,
                        LightLeak, CtaKeyword
  src/PromoReel.tsx     Beat types, BeatView per beat type, heroCamera, promoDefaults
```

**Beat types** (in `props.json`, all times in seconds):

| type | fields |
|---|---|
| `hero` | `hook?{badge?,text}` (red DIQQAT-style badge + hook line visible from frame 0, plus a zoom snap; fades out when the title builds), `image`, `fit?` (`cutout` default: transparent PNG in the lower 72%; `cover`: a full-frame 9:16 image that already has its background), `tags[{label,x,y,at}]`, `title`, `subtitle`, `titleAt`, `titleTop?` (title block top in %, default 9; lower it when heads sit high so the tags don't hit the subtitle) |
| `caption` | `media`, `label`, `statement?`, `statementAt?`, `dim?[]` (word indexes shown at half opacity), `slide?[]` (word indexes that slide in from the lower right), `strike?[]` (word indexes struck through in red after the statement lands, with a scratch sound), `flash?` (default true) |
| `punch` | `media`, `word`, `sub?` |
| `tension` | the worried beat: `media`, `origin?`, `zoomTo?` (punch-in, eases in), `line?` + `lineAt?`, `small?` + `punch?` + `punchAt?` (big orange stacked words), `textPos?` (`top` / `bottom`: bottom adds a dark fade; use it when a face fills the top half), `timer?{from,to?,at?}` (exam clock in seconds, accelerating, red near zero; chain two beats e.g. 300→298, then 298→0), `shake?`, `pulse?` (red heartbeat edge) |
| `broll` | `media` (image or .mp4/.mov/.webm), `origin?`, `startFrom?` (frames), `steps?[{at,text}]` (numbered step pills, for demos), `chips?{at,items[]}` (grade/result chips popping in) |
| `board` | `headline`, `sub`, `subAt?`, `mockup?`, `mockupAt?` |
| `cta` | `line1`, `line2`, `keyword`, `line2At?`, `keywordAt?`, `comment?` (comment box that types the keyword and taps send, with a bouncing arrow) |

Top-level props: `beats`, `voiceover?`, `music?`, `musicVolume?` (default 0.25), `progress?` (orange progress bar on top), `sfx?` + `sfxVolume?` (default 0.6): sound effects placed automatically (whoosh into every cut, pops on text and tags, impacts on punch words, timer ticks, a riser + ding on the keyword, key clicks on the comment). Run `./scripts/sfx.sh` once to synthesize them into `public/sfx/`. Audio files go in `public/`.

## 4. Making it hooky / viral (default for new reels)

- **The first frame must carry text and motion.** It is the cover and the scroll-stopper. Use `hook` with a callout of the audience ("2009–2011-yilda tug‘ilganlar") and a red badge (DIQQAT). Never start on a flash or an empty frame.
- Turn on `sfx: true` and `progress: true`.
- **Give every 2–3 s a new visual event.** No beat may run longer than about 3 s without text or a cut. Caption long demos with numbered `steps` that match the voiceover, and end with result `chips`.
- **Turn the pain point into a `tension` beat** with a timer, a red pulse and punch words.
- **Make the CTA demonstrate the action:** use `comment: true`, so the box types the keyword.
- Check that the mixed audio has its max under -1 dB (`ffmpeg -af volumedetect`).

## 5. Adapting it

- **Beat order is flexible.** Keep the hero first, the CTA last, and at least one grid board in the middle. Keep the total at 20-40 s.
- **Tags.** `x` and `y` are the pointer tip in % of the frame, at the wide shot. The hero camera pans to each tag's `x` as it pops. Check them on a still at the end of the hero beat (all tags visible) and adjust.
- **Long words.** If a headline overflows 1080 px, lower that beat's `fontSize` in `PromoReel.tsx` instead of letting it wrap.
- **Voiceover timing.** Fit the beat durations to the VO. If the VO runs long, stretch the b-roll and demo beats, not the text beats.
- **Brand colour.** Change `C.orange` and `HERO_BG` in `kit.tsx` together.
- **Output.** Render 1080x1920 at 30 fps with CRF 18. That suits Instagram Reels and TikTok.

## 6. Style B: handwritten checklist (`ChecklistReel`)

Reference: the "Best Time to Take Vitamins" reel. It is a single continuous shot of about 10 s with no cuts:
- an off-white paper background with a large serif title (DM Serif Display);
- 4–5 rows, each a glossy 3D capsule icon plus a navy label;
- a red pen that writes each row's answer in handwriting (Caveat), revealed left to right under the pen tip.

**Hook:** frame 0 shows the full list with empty answers, which creates a curiosity gap. The pen glides in from the lower right.

`Checklist.tsx` builds it. Props:
- `title` ("\n" splits lines);
- `rows[{label, answer, icon, color}]`, where `icon` is mic / pen / book / headphones / check / star;
- `footer?{lead?, brand}`: written after the rows, with the brand big and underlined, plus a ding;
- `sfx?` (pen scribble per word);
- `music?` + `musicVolume?`.

The duration is computed from the text lengths: about 3 frames per character.

Rules:
- Keep answers short (≤ 14 characters) so they fit the answer column.
- The footer must stay above the bottom ~20% of the frame.
- Render with `npx remotion render ChecklistReel out/x.mp4 --props=props.json`.
- Tell the user to add trending music in the Instagram/TikTok app. Don't reuse a third party's audio.

Example: `examples/goprep-ielts-checklist.props.json`.

## 7. Style C: talking-head "N habits" edit (`HabitsReel`)

Reference: "IELTS 8 uchun sizda bo'lishi kerak bo'lgan 5 ta odat". The user's own single-take talking-head video stays underneath the whole edit as one continuous voice track.

| Part | Starts | What it shows |
|---|---|---|
| 1. Hook | 0 s | Talking head with a white pill that glows blue ("IELTS 8+"), a small corner badge ("uchun"), an italic subline typed word by word, and a bold last line ("5 TA ODAT") with a punch-in zoom. |
| 2. Board | `boardAt` | Pushes in from the right: a grey pin board of numbered pastel cards (pin, number, title, short description). The camera flies to each card at its `at` time, when the habit is spoken. |
| 3. Product | `appAt` | Pushes to the product `clips[{src, from, to}]`, cut on the voiceover's beats, each with a punch-in. |
| 4. CTA | `ctaAt` | Pushes back to the face: a glowing title ("IELTS UCHUN") and blue icon tiles popping in. Then a search pill types the comment keyword at `typeAt` (when it is spoken) and taps the arrow. |

Workflow:
1. **Timings come from the speech.** Run `python3 -I .claude/skills/promo-reel/tools/transcribe.py <voice.wav> small` (needs `pip install faster-whisper`). It prints segments and writes word timestamps to `<wav>.json`. Uzbek comes out phonetically garbled, but the timestamps are good. Ask the user for the exact script and map its phrases onto the timestamps.
2. **Normalize the voice:**
   `ffmpeg -i head.mp4 -vn -af "highpass=f=70,loudnorm=I=-14:TP=-1.5:LRA=7" voice.wav`
   Put the muted video in as `head`. Phone recordings often clip.
3. Put the hook and CTA text in the top ~20%, above the face. Put the search pill at ~64%.
4. Example: `examples/goprep-5-odat.props.json`.

## 8. Style D: hand-drawn story (`StoryReel`)

Reference: the "Kelin va qaynona…" reel.
- **Look:** a charcoal background (#4B4A4F) with white line-art stick figures and objects on a ground line, and a few orange accents (glow, hearts, flag, key words).
- **Motion:** each element draws on stroke by stroke. Each scene erases before the next one starts.
- **Ending:** a title card and a speech bubble.

**Voiceover:**
- Use the user's own recording if they have one (then get word timings with `tools/transcribe.py`).
- Otherwise use TTS: `python3 -I .claude/skills/promo-reel/tools/tts.py uz-UZ-SardorNeural script.txt vo.mp3 +10%` (`pip install edge-tts`; the female voice is uz-UZ-MadinaNeural). It writes per-word timings to `vo.mp3.words.json`. It already trusts the sandbox proxy CA.
- Respell for TTS: IELTS → "ayelts", goprep.gg → "goprep nuqta ji ji", 7.5 → "yetti yarim", 4 → "to‘rt".
- Normalize the result with loudnorm.

**Scenes (props JSON):**
- `scenes[{start, end, els[]}]`. Each element is `{b: builder, at: sec, dur?, …params}`.
- Start a scene ~0.1 s before its clause. Set each element's `at` to the word it illustrates.
- Builders in `Story.tsx` → `BUILDERS`:
  - **People and places:** person (pose down/up/point/sad/type, cap, woman), university, door, board, desk, table.
  - **Objects:** certificate, chart, laptop (screen text), bulb, cards, roadmap, tag, jar, calendar, scroll.
  - **Marks and text:** ground, glow, cross, arrow, burst, hearts, text, bubble.
- Add a builder when a story needs a new object.

**Without a voiceover:**
- Omit `voice` from the props. The composition's defaults carry no voice, so nothing leaks in.
- Keep the scene timings from the script so the user can record over them later.
- Then lift the SFX-only mix: `ffmpeg -i in.mp4 -c:v copy -af loudnorm=I=-20:TP=-1.5 out.mp4`.

**Camera and sound (automatic):**
- **Camera:** each scene is framed like the reference. The drawing fills ≈90% of the width (figures about a third of the frame height), the ground sits at ≈67% of the height, and there is a slow 3% push-in. The ground line is re-fitted to span just the drawing.
- **Strokes:** they keep a constant on-screen width. Never use `vector-effect: non-scaling-stroke`, because it breaks pathLength draw-on in Chrome.
- **Sound (`sfx: true`):**
  - pencil scribble while each element draws;
  - a swish on every scene change;
  - a chime on orange accents (glow / hearts / burst / bulb / tag / flag / bubble / big orange text);
  - a scratch on crosses;
  - a soft impact under big orange numbers.
  - Override per element with `sfx: 'chime' | 'pop' | 'impact' | 'scratch' | 'none'`.
- Run `./scripts/sfx.sh` once (it makes chime.wav too).

**Rules:**
- Draw in the 1080×1920 drawing space with the ground at 1120. The camera rescales each scene.
- Hold the end card ≥ 2 s after its last word.
- Check one still per scene before rendering.
- Tell the user to add soft music in the app.

Example: `examples/anvar-goprep-story.props.json` (+ `.tts.txt`).

## 9. Style E: illustrated story (`IllustratedReel`)

Reference: the bashar.uz "ilm" reel.
- **Look:** flat vector scenes in a teal palette (#0B2324 → #3E8C84) with warm lamp light (#F2C27B) and faceless characters.
- **Motion:** each scene has parallax layers and a slow 6% push-in. Scenes change with soft dissolves (with a little blur).
- **Frame:** the reference has a small logo top-centre and its brand at the bottom. These are off by default (`logo: true` / `brand` turn them on). The user prefers the brand only inside the story and on the end card.
- **Subtitles:** in the dark lower third, at y≈1390, two lines, 58 px, weight 800. Words light up karaoke-style: unspoken words are dim, spoken words are white, `keys` words are gold. Only one cue shows at a time.

**Scenes are code** (`SCENES` in `Illustrated.tsx`), built from primitives:
- `Layer` (parallax), `Stars`, `City` (lit windows), `Books`, `ArchWindow`, `LampGlow`;
- `Person` (stand / sit / desk / cheer / sad, cap, hijab, beard, older), `Desk`, `Laptop`, `Phone`, `useCount` (animated numbers).

Product reveals should be sudden: `find` flicks a feed with motion blur, accelerating, then stops dead on the product post (`FIND_STOP`) with a punch-in, white flash and impact. Don't type a URL slowly.

The existing scenes are: graduate, repetitor, class, certificate, study, mock, find, roadmap, savings, score, university, family, end. Write a new scene component when a story needs one.

**Props:**
- `scenes[{id, start, end}]`
- `cues[{text, start, end, keys[]}]`
- `end`, `brand?`, `logo?`
- `voice?` (omit: the user records later)
- `sfx?`: whoosh between scenes, chime / ding on reveals, ticks on counters, keys on typing, impact on the big score.

**Timings without a voice:** run `tools/tts.py` only to get natural word timings (`vo.mp3.words.json`). Build the cues from them and do not include the audio.

**Image generation costs the user credits** (Higgsfield ≈0.25 credit per image). Ask before generating; code-drawn scenes are the free default.

Example: `examples/anvar-goprep-illustrated.props.json`.

## 10. Style F: product showcase edit over real footage (`FurnitureReel`)

Motion language comes from the "5 ta viral Reels" reference (3D kinetic type, whips, flashes). It is re-dressed per product; for furniture that means champagne gold, cream and ink, Oswald plus a DM Serif Display accent, and floating gold dust.

**Timeline:** one global clock = the talking-head take's own time. Its audio is the continuous `voice`. B-roll `shots` cut in over the voice (J/L-cuts).

**Shots** (`shots[]`):
- `{src, from, to, srcStart?, rate?, follow?, still?, zoom?, origin?, trans}`.
- `follow: true` keeps the head clip in sync.
- `trans` is `zoom`, `whipL`, `whipR` or `cut`. Whips overscale so the frame edge never shows.
- Every shot drifts in scale and rotation. `punches[]` adds beat punch-ins.
- Freeze the final frame with `still` for the CTA tail (export the last frame as a jpg).

**Overlays:**
- `titles[]` with kinds `fly3d` (letters fly through Z with trails on a drifting 3D plane), `slab` (extruded word slams from huge, tracking collapses, shake), `serif` (gold accent), `small` (tracked caps + gold rule).
- `callouts[]`: a ring and leader line tracked by `[sec, x%, y%]` keyframes to a product part, plus a frosted label.
- `swatches[]`: colour dots, a word per beat, then a stamp.
- `cta`: blur and dim, a bouncing pin, a slab and a serif sub.

**Workflow:**
- Transcribe for word timings (Uzbek text comes out garbled). Ask for the exact script if you need word captions, or use keyword titles only.
- Put cuts on the music grid (120 bpm: multiples of 0.5 s) near phrase starts.
- Place callouts from a gridded frame strip.
- Check stills, then dense frame strips around every cut.

**Music:** `python3 -I tools/music.py music.wav <sec> 120 house` makes an original deep-house bed. Its drop lands at bar 1 (2 s).
- Mix with `musicVol` ≈ 0.16 under the voice, `musicVolOpen` / tail louder.
- Process the voice: highpass, acompressor, loudnorm −14.

**Export:**
- `--pixel-format=yuv420p`, then re-encode `scale=in_range=pc:out_range=tv,format=yuv420p` (Remotion's jpeg frames otherwise give yuvj420p).
- `loudnorm=I=-14:TP=-1.5` on the final mix.

**Product hero ending** (bass drop):
- Generate music with a hero section: `tools/music.py music.wav <sec> 120 house <hero_at_music_time>`. It adds a riser, a half-beat of silence, a sub boom, then 808 bass with glides, a half-time snare and hat rolls.
- `hero_at` must be a bar start. Use `musicOffset` to slide the music so a bar lands where the voice ends. Example: offset 1 s means bars land at odd seconds, so hero 22 s in the file plays at 21 s.
- `hero{at, until, vol}` adds a drop flash, cinematic letterbox bars, kick-synced 2.8% bumps and a vignette pulse, and raises the music to `vol`.
- Cut to the cleanest product shots. Speed-ramp the first one: a 0.5× shot, then a `cut` shot continuing at 1× from the matching `srcStart`.
- Keep type minimal (one `small`, one `serif`). Close on a frozen frame with the `cta`.

Example: `examples/mebel-showroom.props.json`.

## 11. Style G: "resources by level" talking head (`ResourcesReel`)

Reference: the "IELTSga tayyorgarlik — Band 5.5–6.5 / Band 7.0–9.0" reel.
- A white title and a red section word (white outline) that re-animates per section.
- Level pills on the left and right.
- When the speaker raises the left hand, the lower-level resource icon pops on the left. When they raise the right hand, the higher-level one pops on the right. Both clear just before the next cut.
- CTA: "Hammasini olish uchun izohda + qoldiring", with a pulsing + badge and a bouncing arrow.

**Don't touch the footage.** Users notice quality loss. No grade, brightness or contrast change; only the soft top gradient behind the type.
- Render with `--image-format=png --crf=12 --x264-preset=slow --pixel-format=yuv420p`.
- Then tag the stream with `-c copy -bsf:v h264_metadata=video_full_range_flag=0:colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1`.
- Verify the match with a PSNR / mean-RGB check against the source in an overlay-free area (≥40 dB and about 1 level).

**Building it:**
- Find the hand raises from a 4 fps strip of the hands.
- `segs[{srcFrom, srcTo, scale?}]` reorder or trim the single take into sections that match the music's accents.
- A section can reuse a gesture pair. Give the repeat a small punch-in (`scale` 1.06) so it reads as a new angle.
- Put icons at finger-up: `sections[{start, word, left{icons[], label, at}, right{…}}]`.
- Icons are original vector tiles in `ICONS` (cambridge19, engnovate, iot, dmono, chatgpt, goprep, speakpractice). Add new ones there rather than pasting third-party logo images.
- Music: when the user asks for the reference's own music, extract its audio track (`-vn`) and keep it at its level.

Example: `examples/ielts-resources.props.json`.

**v2 options:**
- `levelsUnder: true` puts the band label under each icon group (as in the reference), instead of pills at the top.
- `icons` accept image tiles, `{img, bg?, pad?, text?, textColor?, mask?, color?, contain?}`, so real logos can be used. Sources:
  - Simple Icons masks (OpenAI);
  - site SVG logos (ieltsonlinetests.com `/themes/iot/images/logo.svg`);
  - Google's favicon service (`google.com/s2/favicons?domain=…&sz=256`), for sites that block bots (Engnovate);
  - the user's own reference frames, for book covers and app tiles that have no public file (Cambridge 19, IELTS Speaking Practice 2026, the "D" tile).
- `join: '+'` shows two icons with a small + badge between them.
- `overlayOnly` and `cues` work as in `TiersReel`: composite with ffmpeg for colour-exact HEVC output (PSNR ≈50 dB).
- Silent takes: when both videos have no audio, deliver silent. This user prefers no music and no sound effects on silent takes, so composite with `-an`. Ask before adding SFX.

Example: `examples/ielts-resources-v2.props.json`.

**Sticker text skin** (`skin: 'sticker'`), from the "Studying for IELTS — Band 7.5–9 / Band 5–6" reel:
- Rounded heavy Fredoka text with a thick dark-brown outline and a hard drop.
- Yellow title.
- Band labels pinned above each side, coloured by `levelColors` (red for the lower band, green for the higher).
- The skill name in white under each icon. Section words are shown capitalized.
- CTA: an orange outlined headline at the top, plus a white comment line at chest height that types in word by word, ending with an optional emoji image (`ctaLine2Emoji`, Twemoji SVG).

Example: `examples/ielts-resources-sticker.props.json`.

## 12. Style H: "8+ resource table" (`ScoreTableReel`)

Reference: the Speaking / Listening / Reading / Writing "8+" table reel.
- Frosted mint rows with three cells: skill icon and name, an 8+ pill, and the resource.
- The rows build in on frame 0. That is the hook.
- When the speaker names a skill, its row lifts and gets a green glow, its icon wobbles and its pill turns solid green.
- When they name the resource, it springs into the third cell with a small sparkle burst.
- The footage is untouched. The only addition is the cards' drop shadow.

**Props:** `rows[{skill, label, badge?, at, resource{at, tile? | text, sub?, caption?}}]` and `top`.
- `skill` is one of listening / vocabulary / reading / speaking / writing.
- `tile` is youtube or preppy. All icons are original SVG in `SKILL_ICONS` / `RESOURCE_TILES`.
- Take the times from the transcript: `at` = when the skill word starts, resource `at` = when the resource word starts.

**"Same music as the reference" when the reference also has a voice:** separate the stems with `tools/separate_music.py <ref44.wav> <outprefix>`.
- Setup: `pip install torch torchaudio --index-url https://download.pytorch.org/whl/cpu && pip install demucs`, run with `SSL_CERT_FILE=/root/.ccr/ca-bundle.crt`.
- The script runs htdemucs and writes the drums+bass+other stem as `_music.wav`.
- Verify the stem is voice-free (transcribe it: no words).
- Mix with the user's voice normalized to −15 LUFS and the music to −23 LUFS, then loudnorm −14 for the final mix.

**Phone clips with rotation metadata:** Remotion's `OffthreadVideo` applies the rotation, so don't pre-rotate.

**Quality check:** compare frame-aligned frames decoded from the start of both files, not `-ss` seeks (seeking lands on different frames). Expect ≥38 dB.

**Real logos and the clean look (the "cafe table" reference):**
- Resource `img` (with `imgH`) draws a real logo, optionally with `text` (`textSize`) or `caption` under it. Assets that worked:
  - The official YouTube icon: the Simple Icons path in #FF0000 with a white play triangle drawn behind it.
  - The real Preppy face from goprep.gg, cropped to its alpha bbox.
  - GoPrep's `favicon.svg` above "Goprep.gg" (`imgH: 50`, `textSize: 31`).
- `clean: true`: no drop shadows, no blurred glow, no pill shadow; each cell gets a crisp 2 px hairline outline. Pair it with `overlayOnly: true` and the §23 ffmpeg composite.
- That reference doesn't highlight the active row. Rows slide in from the left with a small tilt in the first ~10 frames, then only the resources pop on their words. Use `highlight: false, enter: 'left', scale: 0.91, top: 1050` (an 800 px wide table).
- Keep the rows in the order the speaker says them, not the reference's skill order.
- **Section clicks:** `ui_sfx.py` click.wav at −9 dB, 20 ms before each row's `at`, mixed onto the stream-copied voice (limit only the effects bus). Example: `examples/ielts-table-click.props.json`.

Examples: `examples/ielts-8plus-table.props.json` (original tiles, music + SFX) and `examples/ielts-table-real-logos.props.json` (real logos, clean, silent, voice stream-copied).

## 13. Style I: "level ladder" (`LadderReel`)

Reference: the "Agar bu kerak bo'lsa → bundan foydalaning" reel.
- Left hand up: an IELTS score card pops top-left (red band, big score, 5-segment level bar).
- Right hand up: that level's resource icon pops top-right.
- Word-by-word white captions at chest height (y≈1290).
- Finale: "Agar IELTSdan 8 olmoqchi bo'lsangiz" with an 8.0 card in the centre, then the hero resource icon in the centre with two caption lines (`below`) and a bass hit.

**Props:**
- `steps[{score, scoreAt, icon, iconAt, out}]`
- `captions[{text, start, end, y?, below?}]`
- `finale{score, scoreAt, icon, iconAt, hit?}`
- `icon` is a `LADDER_ICONS` key (original drawings: owl, liz, engnovate, goprep) **or a real logo tile** `{img, bg?, pad?, topText?, topColor?, radius?}`. Prefer real logos, because real icons build trust. Use the official Duolingo Play Store icon (`=w512`), the ieltsliz.com icon on white with `topText: "IELTS"`, Engnovate's favicon rebuilt to 512 px and GoPrep's `favicon.svg`.
- `clean: true`: no card shadow, no icon drop shadow, and captions get a crisp 6 px dark `WebkitTextStroke` instead of `textShadow`. `overlayOnly: true` renders the graphics on transparent for the ffmpeg 4:2:0 composite (see §23). Use both whenever the user cares about quality.
- With a continuous single take, keep the reference's level order if the gestures already match it (5 → 7 → 6 → 8 here), so the left and right finger points line up. Time `scoreAt` to the left-finger frame and `iconAt` to the right-finger frame, from a 10 fps strip.
- **"Hammasi" placement (latest user rule, 2026-11-24):** on "Agar hammasi kerak bo‘lsa", show **only one IELTS 8.0 card, above the head** (`finale.score: '8.0'`, `scoresTop` ≈ 20–150 so it clears the hair, `scoresOut` = end + 1). It stays up through the Goprep hero. With `scoresTop` set, the single card is drawn 230 px wide and centred. This replaces the earlier three-card 5.0|6.0|7.0 row; never put the card at the chest. SFX: click + one pop.
- **"Hammasi" finale (preferred upgrade):** `finale.score: "5.0|6.0|7.0"` pops every level card in a row (0.18 s stagger, pop SFX each), then the Goprep hero lands with whoosh + boom + sparkle. Order the steps ascending: 5.0→Duolingo, 6.0→Engnovate, 7.0→IELTS Liz. In captions, `*word*` turns a word yellow (bu, bundan, hammasi, Goprep.gg). Example: `examples/ielts-ladder-hammasi.props.json`.
- **Logo files:** `template/public/logos/liz_full.png` (the ieltsliz.com 192 px site icon upscaled to 512 on white; the site itself sits behind a bot wall, so take it from Google's s2 favicon service at `sz=256`) and `engnovate_hd.png` (a copy of the 512 px Engnovate rebuild) now live in the template, so a fresh container needs no download.
- **SFX for the numeric ladder (user standard):** a click on each score card; pop + correct on each resource; on "hammasi" a click plus a pop (one per card if a row is ever used); whoosh + boom + sparkle on the Goprep hero. Example: `examples/ielts-ladder-garden.props.json`. There the speaker holds a mic in the right hand and does both gestures with the left (finger up = score, point down-right = resource); time to those.
- **Skill-ladder variant:** a non-numeric `score` renders a skill card (red "IELTS" band plus the skill name, sized to fit, no level bar). For a take that ends "Agar **hammasi** kerak bo‘lsa → Goprep.gg dan foydalaning", use the steps Listening→YouTube, Writing→Engnovate and Speaking→HelloTalk, then the finale "Hammasi"→Goprep.gg. Those match the user's own tier picks.
  - SFX: a click when each skill card pops, pop + chime on each resource, and whoosh + boom + sparkle on the Goprep hero.
  - Example: `examples/ielts-ladder-skills.props.json`.
- Keep the voice by stream-copying the source audio (`-map 0:a -c:a copy`), so there is no re-encode and no processing.

**Editing rules learned here:**
- Before trimming pauses in a locked single take, measure the pose jump: compare the best-matching frame pair against the take's own adjacent-frame difference. If it's larger than the natural motion maximum, keep the take continuous. Jump cuts that save 0.2 s aren't worth it.
- Order ladder levels ascending (5 → 6 → 7 → target) when you can cut freely, and keep each level's resource pairing. In a continuous take, follow the gesture order instead (see above).
- "Same background music": separate the reference's stems first. If the music stem is near-silent (median ≈ −50 dB), the reference has no music. Reuse only its sound effects (here a bass hit at the hero reveal, cut from the stem) and tell the user.
- Voice cleanup for phone takes: `highpass=f=90,afftdn=nf=-30,acompressor,loudnorm`.

Examples: `examples/ielts-ladder.props.json` (original icons, music + SFX) and `examples/ielts-ladder-real-icons.props.json` (real logos, `clean`, silent, the same continuous take).

**Copying a viral reference's sound design** (proven on the ladder reel):
1. Run `tools/separate_music.py` on the reference. The `_music` stem is SFX + bed without the voice.
2. Map onsets to the on-screen events. Score cards had a sharp double click (−16 dB). Resource icons had a bright bell ding with a low tone (−10 dB, louder). Under everything was a 43–54 Hz sub pulse about every 0.8 s, plus ~300 Hz slides.
3. **Prefer rebuilding over lifting.** Lifted one-shots still carry the reference's music underneath, and users hear it. Measure the partials up to 22 kHz (the main ding tone here was at 12.9 kHz, above a 12 kHz cap) and synthesize clean versions: `python3 -I tools/ui_sfx.py public/` writes click.wav (two ticks 78 ms apart), ding.wav (2344 Hz + 2372 Hz beat + 12.9 kHz + an 8.2 kHz detuned cluster + a 173 Hz tone, holding 0.12 s, then τ 0.17 s) and ding_big.wav. Compare spectrograms against the reference and resample to the same sample rate, because `showspectrumpic` has a linear frequency axis. Only if the user insists, lift one-shots from the cleanest instances: `-ss <onset-0.02> -t 0.6–0.8 -af highpass=f=350,afade…`. Don't reuse the reference's music bed unless asked. Users usually want only the effects.
4. Place them with `cues[{file, at, vol}]` on your own event times (≈20–30 ms before the visual pop). Set `music` to the bed.
5. Match the reference's voice-to-SFX ratio. Measure LUFS of its vocal and music stems, set `voiceVolume` so your voice sits at the same offset, keep SFX at 1.0 (they're near full scale), and loudnorm the final mix.

- **`theme: 'board'`** (user asked for "another board style, change the corners or the font"): one dark scoreboard panel instead of separate mint pills.
  - Leaf corners (34 px top-left/bottom-right, 8 px on the others), a 1.5 px hairline, no shadows.
  - Header `title` + yellow `titleAccent` chip (e.g. "IELTS" + "8+") with a yellow rule that draws in.
  - Rows: yellow 01–04 numbers, the skill icon on a light disc, Oswald 600 uppercase labels. Rows wipe in left to right one by one.
  - The named row gets a yellow side bar and a yellow label; the logo lands in a white slot with a yellow flash ring.
  - Example: `examples/ielts-table-board-theme.props.json` (`scale: 0.9`, `top: 1060`). Same SFX as the mint table: click per row, pop + correct per logo.

- **`theme: 'notebook'`** (reference: the user's "BAND 9 IELTS SPEAKING / PART 1 QUESTIONS" handwritten notes pin): a ruled cream page with a red margin, the row numbers sitting in the margin.
  - Navy handwriting: Architects Daughter caps for `title` / `subtitle`, Patrick Hand for the rows. Hand-drawn wavy underlines, and a cloud badge holding `titleAccent` ("BAND 8+").
  - Each row is "1. Vocabulary → [wobbly pen box with the logo] Anki". The text is uncovered left to right as if written. The named skill gets its underline drawn. On the resource, the arrow and box draw in, the logo pops, and the name is written. Give every resource a `caption` (including YouTube).
  - Ruled lines: one per row (`NRH` 124), sitting under the writing, never through it.
  - Example: `examples/ielts-table-notebook-theme.props.json` (`scale: 0.86`, `top: 1010`).
- **Vocabulary → Anki** (the user corrected IELTS Runner in this slot): `template/public/logos/anki.png` is the classic grey-card Anki icon with two blue stars, cut from the user's screenshot. Use it, not the Simple Icons star mark.

- **"Bloop" reference sound (user's own edit of the puffer-jacket take):** that table has no row clicks. Instead, one short bright bloop lands on each logo pop: about 890 Hz plus the 2nd and 3rd harmonics, a 2 ms attack, τ ≈ 36 ms decay, and about −8 dBFS RMS in its first 5 ms (about as loud as the voice). It's synthesized in `template/public/sfx/bloop.wav`, mixed at −1.5 dB, 10 ms before the pop.
  - The reference board is the same mint table: `scale 0.94`, `top 1052`, Reading and Writing as text-only "Goprep.gg" (`textSize 34`), Speaking as angry Preppy.
  - Its last 2 s (darkened frame + Instagram handle card + music) is an end card. When the user says "only the sound effect and the board", skip it (the dimming counts as a filter).
  - Example: `examples/ielts-table-bloop-ref.props.json`.

- **`theme: 'cork'`** (reference: the craft study-board pin: cork, washi frame, push pins, coloured papers, envelopes). A cork panel with a blue-striped washi frame, a yellow `title` tag with two push pins, and paper stars.
  - Each row is a coloured paper strip (blue / yellow / green / red) that drops in. It carries a cream label tag (skill icon + Patrick Hand name) whose pins pop when the skill is named, and a yellow "8+" sticky note.
  - On the resource, a white card rises out of a matching coloured envelope (it stays inside its row), the cream envelope label writes the name, and a yellow ✓ sticky pops.
  - Give every resource a `caption`.
  - Example: `examples/ielts-table-cork-theme.props.json` (`scale 0.9`, `top 1075`, title "IELTS 8+ resurslar"). SFX: click per row, pop + correct per logo.

- **Seated list take with no gestures** (2026-12-20, mall: "Listening, YouTube. Speaking, Preppy AI. Vocabulary, IELTS Runner. Reading, Goprep.gg."): use the regular mint table (`clean`, `highlight: false`, `enter: 'left'`, `scale 0.91`, `top 1080`) with the rows in spoken order. A resource pops ~0.15 s after its name starts. Whisper hears "Preppy AI" as "RPA" in `uz`, so transcribe in `en` with the lineup as the prompt. When the speaker says IELTS Runner for Vocabulary, use it (the Anki correction applies only when nothing is said). Example: `examples/ielts-table-mall-seated.props.json`.
- **`appear` (mint table):** the number of seconds to wait before the rows build in. Use it when the take opens on an intro (back turned, walking through a door) so the table lands only once the speaker faces the camera, with a soft whoosh. Example: `examples/ielts-table-door-entry.props.json` (`appear: 1.1`; "Okay, okay. Speaking, Preppy AI. Vocabulary, IELTS Runner. Listening, YouTube. Reading, Goprep.gg.").
- **Band-ladder table** ("IELTS besh — Duolingo, olti — IELTS Liz, yetti — Engnovate, sakkiz — Goprep.gg"): the regular mint table with `skill: "none"` (no icon; the label shifts left), label "IELTS band", and `badge` 5.0 / 6.0 / 7.0 / 8.0.
  - Used for walking takes with no gestures. Whisper hears the numbers as "Besh / Alter / Yeta / Akkas" and IELTS Liz as "Lease".
  - Example: `examples/ielts-table-band-ladder.props.json`.

### Style H2: "IELTS LEVEL UP" staircase (`LevelBoardReel`, `src/LevelBoard.tsx`)
For band-ladder takes, when the user wants scores shown **only after they're spoken**, on an engaging board.
- **Locked start:** every level starts locked (grey, padlock, "?.?", "LOCKED") as a curiosity gap.
- **Unlock** (`at` = number word start + about 0.25 s, i.e. after the word is said): the row flips open (rotateX) and takes its colour (5 red-orange → 6 orange → 7 green → 8 gold). The number counts up from the previous level over 10 frames, an unlock ring bursts, the side meter climbs, the header "k/4" dots fill, and the whole board does a small bump.
- **Resource** (`resource.at` ≈ name onset + 0.25 s): the logo slides in and the name is wiped on. The top level gets a gold confetti burst.
- **Staircase:** each higher level steps 34 px right. `top` 1010 sits it on the chest/waist of a walking take.
- **SFX:** a whoosh in; per unlock a click + 5 synthesized ticks (2.4 kHz, 65 ms apart) + a pop; per resource a pop + correct; on the top level a boom + sparkle.
- Example: `examples/ielts-level-up-board.props.json`.

## 14. Style J: YOMON / YAXSHI / AJOYIB tiers (`TiersReel`)

Reference: the "Fikrlash / Qidirish / Kod yozish…" app-tier reel.
- Three white app cards sit under the tier labels; the centre one is raised.
- They start heavily blurred. When the speaker says each tier word (rasvo / yaxshi / zo'r), that card snaps sharp with a punch and a ring burst, and its label lights up (red, yellow or green, with a crisp dark outline, not a glow).
- A white topic pill with an emoji sits at chest height.

**Props:** `topics[{title, emoji, start, reveal[3], logos[3]}]`.
- **Reveal timing:** time `reveal` to the gesture, not the word. Speakers say the tier word first and finish pointing 0.3–0.6 s later. Make a 10 fps strip of the hands with decisecond labels and pick the first frame where the finger is fully extended toward that card. Users notice early reveals.
- Each logo is `{name, kind: 'mask', file: svg, color | gradient}` for monochrome brand marks, or `{kind: 'img', file, radius, scale}` for full-colour icons.

**Real brand icons:**
- **Simple Icons** (`npm pack simple-icons@15.12.0`): monochrome SVGs with official hex colours, covering Google Translate, Anki, Instagram, YouTube, OpenAI, Gemini, Perplexity and Claude. Tint them with CSS masks; use gradients for Instagram and Gemini.
- **Apps not in Simple Icons** (e.g. HelloTalk): fetch the Play Store page `play.google.com/store/apps/details?id=<pkg>` and download its `og:image` at `=w512`.
- **The user's own brand:** take the site's `favicon.svg`. For sub-products, crop their artwork from the site's OG images and screenshots and key out the background.
- **Emoji:** Twemoji SVGs (`npm pack @twemoji/svg@15.0.0`).

**Colour-exact output for HEVC phone footage:** Remotion's decode shifted the RGB means by about 3 levels. Instead:
1. Render the graphics only (`overlayOnly: true`) as `--codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png --muted`.
2. Render the audio separately (`--codec=wav`).
3. Composite in ffmpeg: `[1:v]format=yuva444p,scale=out_color_matrix=bt709:out_range=tv[ov];[0:v][ov]overlay=format=yuv444,format=yuv420p`, with x264 CRF 12 and BT.709 tags. The source pixels pass through untouched; verify the mean RGB is within about 0.5.

**Clean look and the 4-topic IELTS version:**
- `clean: true` removes every shadow. Cards get a 2 px hairline and a 5 px tier-colour ring when lit. Labels get an 8 px black stroke. The pill gets a hairline.
- The reveal blur stays, because it's the style's signature and it blurs only the card graphic, never the footage.
- Logos used:
  - Official Play Store icons for Duolingo, TikTok and HelloTalk.
  - Simple Icons masks for Anki (gradient), Instagram (gradient) and ChatGPT (the OpenAI mark, black).
  - The full-colour YouTube SVG.
  - The GoPrep favicon, and the padded 512 px Preppy and IELTS Runner art.
  - Twemoji 📱 (Telefon) and 📖 (Kitob).
- Gesture rhythm in this take:
  - The topic close-up comes first.
  - The finger points to screen-left (YOMON) ~1.3 s after the topic starts.
  - The finger points up (YAXSHI) ~0.85 s later.
  - The thumb points right (AJOYIB) ~0.9 s after that.
- Take each `reveal` from the 10 fps strip: the first frame where the finger is fully extended.
- Topic titles say "IELTS Listening" and "IELTS Speaking" (the user asked for that earlier).
- Keep only the user's audio: stream-copy it, with no music or SFX.

- **"Viral" SFX (user preferred these to the soft dings):** `tools/viral_sfx.py <dir>` synthesizes the common ranking-reel sound types from scratch:
  - Per topic: a whoosh as the cards fly in (−13 dB).
  - YOMON: a pop (−14) plus a two-tone "eh-eh" buzzer (−16).
  - YAXSHI: a pop (−14) plus a C6→E6 "correct" chime (−15).
  - AJOYIB: a saturated bass boom (−9, audible on phone speakers) plus a sparkle (−17).
  - Limit only the effects bus where voice+fx would clip (smoothed per-sample gain), so the voice keeps its level.
  - The blur reveal is fine with this user. "No filter" means nothing on the footage.
- **SFX on request:** use `tools/ui_sfx.py` sounds, mixed in numpy straight onto the source voice (overlay renders are muted):
  - a click at each topic start (−14 dB);
  - a ding on YOMON (−17 dB) and YAXSHI (−15 dB), and ding_big on AJOYIB (−12 dB), each 20 ms before the reveal.
  - If the sum clips, scale the whole mix to −0.2 dBFS. Mux it with `-c:v copy` and AAC at 320k.
- **`mirror: true`** puts YOMON on the right and AJOYIB on the left. The user asked for it on the pen take, where the final "zo'r" pose ends on screen-left. Rule: AJOYIB goes on the side where the last, highest gesture ends.
- **User-supplied icons:** crop them from the screenshots the user sends (1080×2400 phone captures).
  - Angry Preppy (goprep.gg/preppy-ai): crop the head and drop the floor shadow. Key out the page background by colour distance (ramp 6→32). The white face can stay transparent, because the card is white.
  - IELTS Runner (goprep.gg/games): crop it as a square dark tile including its glow, and show it with radius 28. Both files are in `template/public/logos/`.
- **`row: {y, raise, scale}`** places the card row. The user wants the cards **above the head**, never over the hair. Measure the hair top from frames (here ≈250 px in the closest shots) and fit the row above it: `{y: 58, raise: 38, scale: 0.64}` keeps the side cards ending at ≈y 245.
- **Click + wrong/true set (user's standard):**
  - A click at each topic start.
  - YOMON: pop + "wrong" buzzer.
  - YAXSHI: pop + "correct" chime.
  - AJOYIB: pop + "correct" chime + sparkle.
  - Pick left/right per take from the gestures: YOMON goes where the first point lands.
  - The user's own pink edit of a tier video is a style reference. "Without filtering" means keep the footage's real colours.
- **Fresh container:** the scratchpad and pip packages can vanish. Reinstall with `pip install faster-whisper scipy pillow`, run `npm install` in a copy of the template, and get the browser from `ls -d /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell`. `template/public/logos` now holds every tier logo, including engnovate.png.
- **Section changes get a click** (`ui_sfx.py` click.wav at −9 dB, at each topic start). Keep the viral pop/buzzer, pop/chime and boom/sparkle on the reveals.
- **Default gesture read for this user:** an index finger pointing to screen-right, then a finger up, then a thumb toward screen-left means `mirror: true`.
- Add the viral SFX by default after the user asked for them once. Also offer a clean, voice-only copy, which costs only another mux.
- **Reveal after the point, never before (user rule, 2026-11-28):** the user found reveals at the first frame of the gesture "very fast". Reveal about 0.2–0.3 s **after** the pen or finger has settled on its spot *and* after the tier word has started. Use the later of the two, then add the delay. In the pen take: right-low (YOMON) → at the chin (YAXSHI) → raised high on the left (AJOYIB). Example: `examples/ielts-tiers-pen-4topics.props.json`.
- **Verify reveals with a motion trace (do this every time):** compute the per-frame mean abs difference over the upper-body crop (`crop=900:900:90:250`, downscaled to grey). Gestures show as bursts and held poses as lulls. Set each reveal about 0.15–0.2 s into the lull where the pose is held, and after the tier word.
  - Then render stills just before and just after each reveal and check the pen is already in place.
  - In this user's pen takes the three poses are: pen at the right side or chin (YOMON) → raised beside the left ear (YAXSHI) → raised higher on the left (AJOYIB).
  - Set topic `start` from the spoken topic word, not the cut, so a late AJOYIB isn't cut off by the next topic.
- **Bigger icons (latest user rule, 2026-12-18, "bigger icons" repeated):** use `row {y: 140, raise: 30, scale: 1.0}` + `logoSize: 192`. Crop app icons that have white padding to the glyph's bounding box (4% pad, 512 px) and set `radius: 0`. Don't scale them up, or they overflow the card (see Google Translate). Example: `examples/ielts-tiers-new-apps.props.json`.
- **"A bit different apps" alternate picks (2026-12-18; AJOYIB is always our brand, never changed):** Lug'at: Google Translate / Quizlet / **IELTS Runner**. Listening: TikTok / TED / **Goprep.gg**. Writing: QuillBot / Grammarly / **Goprep.gg**. Logos live in `public/logos` (google_translate, grammarly, quillbot, ted, tiktok, quizlet). Defaults when nothing is asked: Listening is Netflix / BBC Podcast / Goprep.gg, and Writing is Notebook / ChatGPT / Goprep.gg.
- **Intro flash / cold open (user rule, 2026-12-18):** if the clip opens on a flash, colour card or any shot without the speaker, nothing goes on screen until the speaker appears: no cards, no pill and no click. Set topic 1 `start` to the first clean frame of the person, found with a 10 fps strip (for example, a red intro from 0 to 1.5 s gives `start: 1.7`), even if the speech starts earlier.
- **Jump-cut close-ups (2026-12-19, 4 topics: Lug'at / Listening / Speaking / Reading):** each topic opens on a close-up ("X uchun rasvo…") and then cuts to the wide pointing shot. Start each topic on its cut, found from the frame-diff spikes. Even if "rasvo" is spoken in the close-up, YOMON is revealed only after the wide shot's right-hand pose settles. Re-run whisper per topic window to get word times, because full-clip timings drift ~0.3 s early. Picks: Duolingo/Anki/IELTS Runner, Netflix/BBC Podcast/Goprep.gg, ChatGPT/HelloTalk/Preppy AI, Google Translate/Engnovate/Goprep.gg. Example: `examples/ielts-tiers-4topics-closeup-cuts.props.json`.
- **Odd source sizes (e.g. 1078×1920):** keep the native size, with no scaling to 1080. Crop the 1080-wide overlay in the composite (`[1:v]crop=1078:1920:1:0,…`) and export at 1078×1920. Hand left→centre→right means YOMON is on the left (no `mirror`). Example: `examples/ielts-tiers-mall-jacket.props.json` (Lug'at / Listening / Speaking, mall take).
- **Pointing-hand timing by hand x-tracking:** for each frame, take the skin-colour centroid x in crop y 950–1850 at 10 fps. If the hand goes right→centre→left, YOMON is on screen-right, so use `mirror: true`. Each reveal is ~0.15 s after the pose settles and after the spoken word.
- **Card row placement (latest user rule, 2026-12-05):** not at the very top (the app UI covers it) and big. Use `row {y: 170, raise: 30, scale: 1.0}` + `logoSize: 160`; in a desk take the cards end at y≈480, just above the hair. Superseded: `row {y: 30, raise: 24, scale: 0.88}` + `logoSize: 150` (logo ≈ 132 px on screen, against 79 px with scale 0.64 / 124). The side cards end at y≈290, above the hair at y≈365 in the wide shots.
- **Pen-in-hand takes (Writing version):** the speaker may not point left, centre and right at all. Here a pen sat at chest height (YOMON), was raised beside the head (YAXSHI), then raised high (AJOYIB). Read the rising pose from a full-frame 10 fps strip; a chest crop misses it. Use the later of the pose and the tier word.
- For this user's topics, "IELTS Writing ✍️" uses ChatGPT, then Engnovate (the 512 px rebuild of its official favicon), then Goprep.gg.
- When measuring PSNR, crop a region with no graphics. The topic pill covers y≈1270–1400, so use y≥1500.
- **`pillY`** moves the topic pill (default 1270). In takes that open each topic on a face close-up, 1270 covers the chin, and the thumb gestures sit at y≈1100–1450 in the wide shots. Use `pillY: 1500` with `row: {y: 100, raise: 60, scale: 0.95}` (example `examples/ielts-tiers-4topics-above-head.props.json`). Measure PSNR at y≥1700 then.
- This user's spoken tier words can be "rasvo / bo'ladi / voobshe zo'r" ("babshe zo'r" in Whisper). Keep the YOMON / YAXSHI / AJOYIB labels and the 4-topic logo picks.

Examples: `examples/ai-tools-tiers.props.json`, `examples/ielts-tiers-4topics.props.json` (clean, real logos) and `examples/ielts-tiers-writing.props.json`.

### Style J2: paper tiers (`PaperTiersReel`, `src/PaperTiers.tsx`)
The user asked for a "real, paper style, professional" version of the tier reel.
- **Cards:** three taped index cards on cream paper with a red header rule, faint blue rules and a light paper grain. Labels are in Permanent Marker (YOMON red, YAXSHI orange, AJOYIB green).
- **Before a reveal:** a wobbling pencil "?".
- **On a reveal:**
  - A highlighter swipes behind the label.
  - The logo sticks on with a spring.
  - The name is written in Patrick Hand.
  - A pen mark draws in at the top right: a red ✗ for YOMON, an orange ✓ for YAXSHI, and a green circle round the logo plus ✓ for AJOYIB.
- **Topic:** a torn notebook strip with tape at both ends, a red margin and two rules. The title is written in Architects Daughter with a wavy underline, plus the Twemoji emoji.
- **Topic change:** the card contents and the strip text erase over 5 frames, and the paper stays.
- No shadows; the paper is opaque.
- **Props:** same `topics[{title, emoji, start, reveal[3], logos[3]}]` as `TiersReel` (logos in [YOMON, YAXSHI, AJOYIB] order) and `mirror`. `cards` and `strip` override the geometry.
- **Cover mode (raw clip gone):** the default geometry (side cards 304×368 at y 70, centre card at y 10, strip 808×188 at 136,1236) fully hides a default-layout `TiersReel` render underneath. That includes its blur halos, its ring bursts, the cards' −40 px fly-in and the pill squash.
  - Composite over the finished edit and stream-copy its audio, which already holds the clicks.
  - Take the reveal times from the old render: the per-frame Laplacian variance in each card interior jumps from about 4 to over 1000 on the reveal frame. The topic swaps show as spikes in the pill-region frame difference.
  - Check the swap frames (old cards exit and enter) for leaks.
- Example: `examples/ielts-tiers-paper.props.json`.

### Style J3: cork-board tiers (`CorkTiersReel`, `src/CorkTiers.tsx`)
Reference: a craft study-board pin (cork panel, patterned washi frame, twine with clothespins, coloured paper cards, cream tags with push pins, paper stars).
- **Board:** the cork panel sits above the head (`board`, default `{x: 20, y: 18, w: 1040, h: 384}`). It has a blue-striped washi frame, cork grain from feTurbulence, a twine line pinned at both ends, and a few paper stars.
- **Cards:** three cards (YOMON red, YAXSHI yellow, AJOYIB green) hang from wooden clothespins. Each has a cream tag with two push pins (Architects Daughter caps), a ruled white note with a pencil "?", and a name tag.
- **On a reveal:**
  - The card swings on its pin, and its colour saturates.
  - The logo sticks onto the note.
  - The name is written on the tag.
  - A round sticker lands: ✗, ✓, or ★ for AJOYIB, which also gets a paper-star burst.
- **Topic:** a notched yellow paper ribbon with two push pins at `ribbonY` (1500, clear of the chin and the hands).
- No shadows: depth comes from crisp darker edges.
- Same `topics` props as `TiersReel`, plus `mirror`.
- Example: `examples/ielts-tiers-corkboard.props.json`. It reuses the brown-hoodie take's timings and its click + wrong/true mix.

## 15. Style K: captions on an already-cut clip (`CaptionsReel`)

Use it when the user sends a finished-looking clip (own cuts, inserts and music already in) and asks for a "pro edit with interesting captions" but nothing that touches quality. First case: the "Men tovuqman" Preppy prank.
- **Don't re-edit the picture.** No zooms (a zoom upscales), no grade, no shadows. Add only graphics, composited with the §23 pipeline. Stream-copy the audio (`-map 0:a -c:a copy`).
- **Find the script when whisper fails.** Music under mixed languages gave garbage even on the demucs vocal stem. If a screen is in shot, read it instead: crop the on-screen transcript once per second at full resolution and tile the crops. Then time each line from the vocal-stem RMS envelope (50 ms windows): who speaks, then silence, then the reply.
- **Write captions around the payoff.**
  - A hook that teases the punchline (`AI ustozni aldab “Men tovuqman” dedirdim 😂`).
  - Short narration beats on each pause ("1-so‘z ✅", "U hali sezmayapti 😅").
  - A `chips` word chain: one chip appears per spoken word. When the words are read back together, each chip lights yellow (`lit` times), then the row collapses into the `title` punchline at the same spot.
  - The final rant as short subtitles, 2–4 words each.
- **Exact script beats guessing.** If the user can give the SRT or the script, use it and caption the real speech word for word. Do this rather than narration. Keep the SRT's line starts, but re-check one-word replies against the RMS envelope and the screen, because SRT tools put them late (here "Man" was at 8.0 s, not 9.04 s). Use the user's own spelling from their script (they chose "Man tovokman", "tovug‘san"). Leave the scenes they name bare (here: no captions over Preppy's first speaking scene, 0–5.2 s).
- **Mark the speakers.** The AI's lines get `icon: "preppy.png"` (the real Preppy face) before the text, and the human's lines stay plain.
- **Props:**
  - `captions[{text, start, end, y?, size?, emoji?, icon?}]`: `**word**` turns that word yellow, and `\n` breaks the line.
  - `chips{y, outAt, items[{text, at, lit?}]}`
  - `title{text, at, y, size?, emoji?}`
  - Emoji are Twemoji SVGs.
- **Look:** white Montserrat 900 with a crisp black stroke (16% of the font size, `paintOrder: stroke fill`), and no shadows at all.
- **Placement:** narration at chest height (y≈960). Hook between the chin and the laptop. Chips and title at y≈185. While an existing insert (e.g. the chicken photo) covers the chest, move the subtitles below it (y≈1790).
- **It's a series.** The user films the same prank with different words (Man + Toe + Wok + Man = "Men tovuqman"; Man + Core + Coke + Man = "Man qo‘rqoqman"). Reuse the same props shape. Then:
  - Chips: the four English words, each timed to Preppy's one-word reply.
  - `lit`: the four bumps when Preppy reads them back.
  - `title`: the punchline, timed to Preppy's angry repeat, with a fitting emoji (🐔 or 😨).
  - Leave the opening Preppy scene bare.
  - Set the caption `y` just above the laptop's top edge in that take (960 there, 885 in the hoodie take).
  - In the user's script, a mid-sentence "To'xta" can belong to the next line. Check the RMS gaps.
- Examples: `examples/preppy-tovuq-captions.props.json` and `examples/preppy-qorqoq-captions.props.json`.
- **Short question clip ("regular style, creatively"):** e.g. "Hear bilan listen nima farqi bor?" (5.9 s, a selfie in a hoodie).
  - Trim the dead air before the first word (keep ~0.15 s).
  - Pin a yellow `title` "HEAR vs LISTEN 🤔" on the first keyword. Caption the question at chest height (y 1500).
  - Answer it yourself after the last word: stacked answer lines (`**HEAR** = eshitmoq 👂` + a 50 px gloss, `**LISTEN** = tinglamoq 🎧` + gloss), then a tie-in "Shuning uchun IELTS **Listening** 😉".
  - **Freeze frame for the answer:** the phone often moves at the end, so the last frames blur. Pick the sharpest frame (Laplacian variance over the face crop), cut the input there (`-t`) and `tpad=stop_mode=clone`. Never clone a blurry last frame.
  - SFX: a click on each caption section, pop on the title, click + correct per answer, pop + sparkle on the tie-in.
  - Example: `examples/hear-vs-listen-captions.props.json`.
  - **The user then said: "no need freeze, just caption and no need text overlay like video title".** For a plain talking clip, default to captions only. Don't trim, freeze, add a title or add answer cards unless asked.
- **Minimal creator subtitles (`minimal: true`):** the reference is the "How to create UI animation" reel.
  - Small white Inter Tight 600 at 48 px, 1–2 words per cue, exactly as spoken (lowercase mid-sentence, keep the punctuation).
  - No stroke, no shadow, no emoji, no yellow, no pop: a 3-frame fade and a 10 px rise, then a hard out.
  - Put the text over a dark area (hoodie/shirt, y≈1520). Footage and audio stay untouched (`-map 0:a:0`), with no SFX.
  - Example: `examples/minimal-captions-hear-listen.props.json`.
  - **"Simpler white caption" on a desk/screen clip (2026-12-19, Preppy vs ChatGPT "Hilton" skit):** use the same white look, placed at y 1640 over the dark keyboard row. The screens and the curtain are too bright for unstroked white text. Read the lines from the phone's on-screen transcript. Its "YOU" lines are the laptop's speech as misheard by the AI, so check unclear words by re-running whisper on a window with several candidate `initial_prompt`s and comparing `avg_logprob`. Also run it once unprompted in `en`, because English phrases like "Keep dreaming" come out garbled in `uz`. Example: `examples/minimal-white-preppy-chatgpt.props.json`.
  - **`minimalLook: 'yellow'`:** the user asked for the captions "a bit bigger like this yellow caption" (the reference's "ANIMATION" title). Use Unbounded 800 (wide, heavy), uppercase, 88 px, `#F5E21B`, with no stroke or shadow. It uses the same 1–2-word cues and fade.
    - `@fontsource/unbounded` is in the template deps.
    - Install fonts *with* save: `npm install --no-save` prunes other extraneous packages. That once dropped architects-daughter, patrick-hand and permanent-marker.
    - Example: `examples/minimal-captions-yellow-wide.props.json`.
- **"Men tentakman" episode** (Man + Ten + Tag + Man; "Belgi-chi?" → Tag). Preppy then rages "O'zing tentaksan, churban!", followed by "300'ni o'zbekcha ayt-chi?" → "Uch yuz…".
  - The user's clip already had a burned-in hook box at y 140–320 and an end caption at about y 1450 (26–28 s). Keep clear of both.
  - Placement: captions over the blank lower laptop screen (y 1470, white text with a black stroke reads fine on the white screen). Chips and the title over the keyboard (y 1745).
  - Add a viral open-loop line on Preppy's opening ("Oxirida AI jinni bo'ldi 😂") instead of leaving it bare.
  - Light SFX only: a pop per chip and a boom + sparkle on the title, on the effects bus. The voice stays at full level.
  - Large-v3 with an `initial_prompt` of the expected script fixes the one-word replies (Belgi-chi? Tag!).
  - Example: `examples/preppy-tentak-captions.props.json`.
- **One-word fast captions (`fast: true`):** use these when the user asks for "one word caption style":
  - One caption per word, each ending exactly when the next word starts, with a hard cut (no fade).
  - A snappy pop (spring 420/9) from 0.55 with a −6° tilt, uppercase, nowrap, 104 px. Words longer than 11 letters drop to 80 px.
  - Per-word `color`: yellow for keywords, red for "yo'q" and wrong answers, green for the correction ("am"). Add a Twemoji on the punchline words.
  - Word times come from faster-whisper word timestamps on the demucs vocal stem. Run uz, tr and en, plus uz with an Uzbek `initial_prompt`; Turkish often spells Uzbek best. Then fix the words by hand, and line ends come from RMS segments.
  - Place the words over the chest or laptop edge (y≈930 in the desk take).
  - Example: `examples/one-word-fast-captions.props.json`.
  - **With a user SRT:** use its words and spelling. For word times, run faster-whisper medium per SRT window with that line as `initial_prompt` (uz plus tr). A window's first word gets clamped to the window start, so take that one from the RMS onset.
  - In b-roll or service footage, set y≈1330 (lower-middle, clear of the part being shown). Colour the product and part names yellow (Tracker, filtr, amortizator, stoyki, stabilizator). Example: `examples/car-service-one-word-captions.props.json`.

## 16. Style L: phone mockup for a screen recording (`PhoneMockReel`)

Reference: the invitestudio.uz wedding-site promo. A white phone floats over a blurred, dim still and plays the site recording. A social or URL badge pops at the end.
- **Background:** one frame of the recording, cropped to 9:16, then `gblur=sigma=34`, slightly darkened and desaturated. Save it as `public/bg.png`. The `bg` layer gives it a slow 1.04→1.12 push-in. Only the background is blurred; the recording itself never is.
- **Phone geometry (fixed):**
  - Screen 696×1546 (a 1080×2400 recording ×0.644, downscale only).
  - 16 px white bezel, outer radius 92.
  - A 1.5 px grey outer hairline, a 2 px black inner ring and side buttons. No shadow.
  - Centred, so the screen sits at (192, 187).
- **Keep the recording out of the browser.** Render `layer: 'bg'` as ProRes HQ and `layer: 'fg'` as ProRes 4444 with alpha. Then run `tools/phone_mock.sh <project> <recording> <out.mp4>`. The script:
  - Lanczos-downscales the recording to exactly 696×1546 and converts the phone's BT.601 to BT.709.
  - Makes it 30 fps constant frame rate by duplicating frames (phone recordings are variable, ~24 fps; this is not interpolation).
  - Applies a rounded alpha mask (r 77). Without it, the screen's square corners poke out past the frame's rounded outline.
  - Overlays it between the two layers, then encodes two-pass at 12 Mbps and stream-copies the recording's audio.
- **Entrance:** the phone glides up over 20 frames (ease-out cubic, drop 1700). The ffmpeg overlay `y` must use `t*30`, not `n`: `n` ran one frame ahead of the Remotion layer, so the screen jumped out of the frame.
- **"Opened from the website" intro (`intro{url, handoff, time?, tabs?, placeholder?}`):**
  - The screen first shows the phone's own Chrome look: the dark bar `#19100C` and the address pill `#3C312C`, both measured from the recording, in Roboto.
  - The sequence is an empty tab, a tap ripple on the address bar, then the URL typed (1.6 frames per character) with a globe suggestion row. Then a tap on the suggestion and a blue load bar on a dark page, fading at `handoff` into the recording. Its first frame shows the same bar, so the cut is seamless.
  - Pass `handoff` as the script's 4th argument: it delays the recording (`tpad` clone) and its audio (`adelay`, re-encoded AAC 320k).
  - `header: "site.uz"` adds a globe + URL line above the phone for the whole video (white, crisp 5 px stroke).
- **Outro:** a white pill with a globe icon and the site URL (`outro{at, text, icon?}`). It replaces the reference's dimmed Instagram end card, because this user doesn't want darkening. Use the brand's real handle only if the user gives it; never invent one.
- Example: `examples/taklifnoma-phone-mock.props.json`.

## 17. Style M: animated e-invitation (`InvitationReel`)

References: the "Davron & Munisa" video taklifnoma (two scenes, line-art florals, blur reveals) and a beige "a beautiful beginning of forever" poster (double gold frame, serif caps, script, hearts and dot dividers, watercolour leaves, boxed tagline banner). It's a fully designed reel with no footage. The user sells e-invitations (taklifnomation.uz).
- **Scene A, 0 to `sceneB`:**
  - An arched photo (r = half its width) with a gold outline one step outside, and a slow 1.10→1.00 push-in.
  - Line-art florals that draw on by stroke (`pathLength=1` dash). One sits on the arch's top-right; one is small at the bottom-left, kept clear of the names.
  - Watercolour leaves at the bottom-left.
  - The verse in serif caps, with its source in small gold caps aligned right.
  - The groom and bride in Great Vibes at 150 px, separated by line–"va"–line, then a letter-spaced tagline.
  - Exit: every element blur-fades in a top-to-bottom stagger.
- **Scene B:**
  - A heart divider.
  - An oval wreath (rx 250, ry 320) that draws on, with two small florals on its edge (top-left, and bottom-right rotated 180°) that never sit over the letters.
  - A two-letter script monogram split by a diagonal stroke.
  - The invitation lines, then a larger "TAKLIF ETAMIZ", a dot divider, the date (70 px), the venue in bold caps with "to‘yxonasi" and an italic gold address.
  - "Hurmat bilan," plus the family name in script.
  - A boxed banner tagline, like the poster's "two hearts. one promise."
- **Look (v2: the user asked for "not simple fonts"):**
  - Paper `#F7F1E8` with a soft radial lightening.
  - Ink `#5A4232`, gold `#A8865F`.
  - **v3 fix (the user said the capitals looked wrong):** Pinyon Script's A, z and N read as other letters. Use **Allura** for the names and family name, a **Cormorant Garamond italic 600** foil monogram, and **sentence-case** Cormorant for the verse and invitation lines. All-caps paragraphs looked wrong, so Cinzel caps are only for short labels (Taklif etamiz, date, venue, tagline, banner). Before picking a script font, render a comparison sheet of the real names.
  - (v2, superseded) Names, monogram and family name were in **Pinyon Script** (copperplate) with a **gold-foil gradient** (`background-clip:text`) whose sheen keeps sliding. They are written on left→right through a soft-edged mask.
  - Headings are **Cinzel** caps (500/600/700) that settle from wide tracking (+0.28 em) while sharpening. "Taklif etamiz" and the venue are in foil.
  - Details are Cormorant Garamond italic.
  - Camera: scene A drifts in (1.05→1.0) and pushes through (+0.08) into scene B, which arrives from 0.93 and keeps creeping. The florals sit on a nearer parallax layer.
  - Floating gold dust: sharp motes, plus five large soft ones in front for depth.
  - No shadows. Keep the script sign-off at 62 px or less, or it hits the frame.
- **Photo:** offer the user an image-generation prompt for the arch photo (4:5 portrait, warm ivory/champagne palette, the subject centred low, soft top area, no text). Swap it in when it arrives.
- **Content:** with no couple data from the user, use the demo couple on their own site (Azizbek & Nilufar, 18-Sentabr 17:00, «Oqsaroy» to‘yxonasi, Samarqand; Karimovlar va Ergashevlar oilasi). The photo is the hands-with-rings frame from their screen recording, cropped from the site hero with BT.601→709 conversion. Never reuse the reference's couple or photo.
- **Music:** if the user asks for the reference's own track, extract it (`-vn -c:a pcm_s16le`), set `end` to its length and put `sceneB` where the reference cuts (~5 s). Otherwise use `tools/wedding_music.py <out.wav> <sec> [bpm=84]`, an original soft 3/4 waltz: felt piano arpeggios, a melody from bar 3, a string pad, room reverb, around −16 LUFS. The reference's own audio is never reused.
- **Export:** render ProRes HQ with audio, then x264 two-pass at 12 Mbps with `-tune animation`. Flat graphics settle around 8 Mbps.
- Example: `examples/taklifnoma-video-invite.props.json`.

## 18. Style N: marble e-invitation (`MarbleInviteReel`)

Reference: the "Shaxzod & Hilola" black-and-gold rose invite (taklifnoma, 13.5 s).
- **Background:** a white marble slab, `tools/marble.py <out.png> 2160 1920 [seed]`. It's procedural: broad broken grey ribbons with a soft bloom, shown at 0.72 opacity on `#FAFAF9`. The slab is two pages wide, so the page turn is a single **horizontal pan** (0.9 s, inOut cubic) across one continuous stone, with a slow 1→1.03 drift.
- **Botanicals are drawn in code:**
  - `Rose`: three petal rings plus a cupped centre, with radial grey→black gradients and gold-gradient rims.
  - `Leaf`: dark with a gold rim and midrib.
  - `GoldLeaf`: thin gold line art.
  - `GoldSprig`: foil wheat leaves.
  - Clusters are placed by hand (`TOP_A`, `BOT_A`, `WREATH` around R 300, `TOP_B`, `BOT_B`). Each item grows in with a back-ease stagger and breathes ±1.2%. Keep the leaves tucked into the clusters, pointing outward: hanging leaves look dropped.
- **Page 1:**
  - The gold rectangle frame draws on.
  - "Wedding invitation" written on in Allura.
  - The wreath circle draws on and the roses pop in.
  - The **A & N** monogram is written on. It must be complete about 1 s before `turn`.
  - Wrap page-1 HTML in a 1080-wide box, or `Center` centres on the 2160 slab.
- **Page 2:**
  - An arched double gold frame (the arch radius is half the width) and gold sprigs at the sides.
  - Verse in Playfair Display 700 caps, with an italic source line.
  - The names written on in Allura (readable capitals), with "&".
  - Two lines of invitation in caps, the date and time in Montserrat 300, "Manzil", then the venue in Playfair caps.
  - Two gold rings (SVG gradient ellipses) that drop in with a moving glint.
- **v2 (user: "make it Uzbek, no Islamic lines, animate more"):**
  - The heading is "To'yga taklifnoma". Allura has no U+2018, so use an ASCII apostrophe in script. Page 2 opens with "Qadrli mehmonlar!". **No verse or religious lines unless the user asks.**
  - Motion layers:
    - Marble pans slower than the page (+300 px parallax). It's oversized (2780×2440 at −260) so the mid-turn camera pull-back (×0.93) and the ±0.5° sway never show an edge.
    - Rose clusters overshoot the pan by 240·sin(πp).
    - A push-in of 1→1.05 on each page.
    - The wreath turns −14°→4°.
    - Twinkling 4-point gold stars.
    - A light sweep runs along every gold line (animated `gradientTransform` with `spreadMethod="reflect"`).
    - Caps reveal letter by letter (`Letters`).
    - 7 large tumbling petals (r 34–64, gold rim + midrib) in screen space. Small dark petals read as dirt.
- **Music:** the reference's own track if the user asks; `end` = track length, `turn` ≈ 3.55 s.
- Example: `examples/taklifnoma-marble-invite.props.json`.

## 19. Style O: painterly-illustration e-invitation (`PaintedInviteReel`)

Reference: a gouache-style couple in a cosmos meadow with a pastel teal sky.
- **One illustration drives the reel.**
  - Scene A: a slow push-in on the couple, with "To'yga taklifnoma" in Cinzel caps and the names written on in Allura, all in the sky.
  - Scene B (`turn`): the camera tilts up into open sky. The details are ink-brown on the sky: the names, an italic invitation line, a drawn cosmos sprig, the date in Cinzel, the time in rose, then the venue in script with caps under it and the city.
- **Sky room:** when the art has little sky, run `tools/sky_extend.py art.png sky.png 1800`. It blends the art's own top-row colours toward a deeper zenith and adds soft grain. Stack it above the art (`skyExt`, `skyH`) and move the stack with `lift: {a, b}` (A ≈300 to clear the names, B ≈1720 so the art leaves the frame). There's no generative fill and no upscaled detail.
- **Motion:**
  - Painted cosmos (8 notched petals, two-tone gradient) and loose petals drift left→right with gusts at two sharp depths.
  - A soft near layer gets blur on the graphic only. It fades out in scene B, so nothing crosses the details.
  - A ±0.35° camera sway.
- **Source art:** never ship someone else's artwork or a low-resolution image (the reference was 736×949). Use it only for a preview, then give the user prompts: a 9:16 original at ≥2160 px wide, couple in the lower half, top 45% empty sky, no text. Swap the result into `art`.
- **Two-art mode** (`art2`, `sky2`, `sky2H`, `lift2`, `focus2`, `tilt2`, `closing`):
  - Shot 1: couple + names. Lift ≈120 with a 1200 px sky extension.
  - At `turn`: a 0.9 s crossfade, with a gust of the soft near flowers covering the cut.
  - Shot 2: the hands-with-rings art, with the invitation line, sprig, date and time in its sky (top ≈150–500).
  - At `tilt2`: tilt up 1780 px into the extended sky for the names, venue, city and a rose-script closing ("Sizni intizorlik bilan kutamiz").
  - Use rose `#A3405C`: the lighter rose disappears on teal.
  - The user's generated art came in at 941×1672 (a ~1.15× Lanczos upscale is acceptable for painterly art). Ask for a 2× upscale when available.
- **Music:** `tools/wedding_music.py` (original), unless the user supplies a track.
- Example: `examples/taklifnoma-painted.props.json` (two-art).
- **Typography for painterly art: `typo: 'storybook'`.** The user rejected formal wedding scripts (Allura, Great Vibes) on gouache art as not matching, and wants **Latin** text even when the client's card is Cyrillic: transliterate it.
  - Fraunces, a soft picture-book serif, for everything: italic for names and venue (`NK` 0.66 size factor), upright caps for labels, date and time, and italic 400/500 for body text.
  - Sacramento (hand-drawn monoline) only for accents: the "&" and the closing line.
  - Pick fonts from a comparison sheet rendered on the art's own colours, never from memory.
  - Example: `examples/taklifnoma-painted-storybook.props.json`.
- **Client cards in Cyrillic** (only if the user asks for Cyrillic): copy the card's text exactly, and keep the script it's printed in.
  - Set `cyrillic: true`: Great Vibes script plus Cormorant Garamond caps, because Allura and Cinzel have no Cyrillic.
  - `invite` takes any number of lines. `family: {lead, name[]}` replaces the names row in the venue scene. Family names are set in Cormorant italic, because Great Vibes draws ғ like Ғ.
  - Example: `examples/taklifnoma-painted-cyrillic.props.json`.

## 20. Style P: Islamic e-invitation around the user's clip (`IslamicInviteReel`)

- Midnight-navy card with a faint gold 8-point-star (girih) lattice, a double gold frame, and corner star rosettes that draw on and turn.
- The user's faceless clip plays inside a pointed mihrab arch (780×1000, about 1:1 for a 720-wide source), and its gold outline draws on.
- Gold-foil بسم الله الرحمن الرحيم in Aref Ruqaa sits above, with a masked crescent and star at the top right and twinkling stars.
- Names are written in foil script under the arch. At `detailsAt` they give way to the invitation line, date (foil caps), time, venue and city, with a closing line at the bottom.
- The clip's own audio is kept. Inside a component, call hooks before any early return: `useCurrentFrame` after `return null` crashed the render.
- Example: `examples/taklifnoma-islamic.props.json`.


**P2: minimalist version (`MinimalIslamicReel`), which the user preferred.** The arch cropped a head at the frame edge, and the navy ornament read as busy.
- Warm ivory paper `#F4EFE6`, one ink colour, a muted gold accent and 1 px hairlines. No ornaments, lattice or shadows.
- The clip is **never cropped**: it keeps its own 9:16 shape in a softly rounded window, with no zoom inside.
- A small Amiri Bismillah stays on top. At `shrinkAt` the large window (900 wide) glides up and shrinks (600 wide) as one transform, and the details set in below one line at a time: spaced-caps label, script names with a gold &, a hairline with a diamond, date, time, italic venue and city, and a tiny closing.
- Never place a clip into a shape narrower than its aspect when people sit at the frame edge.
- Example: `examples/taklifnoma-islamic-minimal.props.json`.

## 21. Style Q: cinematic minimalist invite for a dark clip (`CinemaInviteReel`)

Use it for moody footage (a silhouette first dance against a window).
- **Page:** a near-black page `#0A0908` that melts into the clip's dark edges, champagne `#E8DCC4` and gold `#BFA27A` type in Cormorant Garamond (italic 500 names at 118 px, a gold "&", spaced caps for small labels), and hairlines only. No ornaments, gradients or blur.
- **Clip window:** close to native width for low-res sources (576→720 is about 1.25×), with soft corners and a hairline ring.
- **Stickers:** `cropTop` hides baked-in stickers at the top of downloaded clips (here a 💍🫀 at y 70–105, so cropTop 118).
- **Timing:** names first. At `detailsAt` they give way to the invitation lines, a hairline, the date, time, venue and city, then a closing line. Everything fades to black over the last 0.9 s.
- **Music:** the user's track via `music`, trimmed to the reel. Pick the start so the track's swell lands on `detailsAt`: find it with a 0.5 s RMS envelope ("Hijo de la Luna" instrumental: intro at 1.5 s, swell at 9.5 s, so start at 1.3 s with details at 7.9 s). The clip's own audio is muted.
- Example: `examples/taklifnoma-cinema.props.json`.

**Q2: "wow" variant (`GrandInviteReel`).** On review the user went back to the plain `CinemaInviteReel` ("previous one was better"). Default to plain Q; offer Q2 only when asked for something more dramatic.
- **Opening:** the couple's names, huge, in **Bodoni Moda italic 700**, with the clip playing *inside the letters*: a black layer with white type in `mix-blend-mode: multiply` over the clip, in an `isolation: isolate` box.
- **Gold trace:** a 1.6 px gold hairline (`WebkitTextStroke`) traces the letters.
- **Reveal:** at `revealAt` the black melts away (the clip surfaces from inside the names), while a gold-foil copy of the names (same geometry) glides down under the window to 0.6 scale.
- **Details:** on the music's swell, in Bodoni (italic body, foil date with a light sweep, spaced caps), with floating gold dust.
- **Page and sizing:** the page must be pure `#000`, or the multiplied window shows as a rectangle. Size the names so the widest one fits inside the clip window (188 px for "Fotima" in a 720 window).
- Example: `examples/taklifnoma-grand.props.json`.

## 22. Style R: top-5 countdown ranking bar (`RankReel`)

Reference: the Russian "5 apps" countdown (Duolingo 5th → YouTube → HelloTalk → BBC Learning English → GoPrep 1st).
- **Bar:** a 1–5 bar at chest height (y≈1080): green→red number headers over dark slots, with hairline dividers and no shadows.
- **Logos:** on each app's name, its logo springs in big (280 px) over the bar near its slot. On the place word it shrinks (150 px) into its numbered slot and the header pulses.
- **Captions:** under the bar, the app name, then "N-o‘rin!", in white Montserrat 800 with a black stroke.
- **`hideAt`:** fades the whole bar and captions out over 0.5 s. The user wanted the table **completely gone after 22 s**, so hideAt is 21.5. Verify with a frame just after.
- **Icons:** real files where available. The BBC Learning English tile is drawn (`logo.bbc`: teal, three white BBC blocks, LEARNING ENGLISH), because the Play page 404s and App Store results aren't the right app.
- **Timing:** app-name times come from unprompted en/tr whisper passes on the demucs vocal stem. A prompted uz pass just echoed the prompt. Place words ≈ the next RMS segment start.
- **Clicks:** one click per app at `nameAt`.
- Example: `examples/top5-ranking.props.json`.

**Background recolour on request (`tools/recolor_bg.py`):** e.g. "change the background to purple".
- It edits **only the U/V chroma planes** of the decoded yuv420p frames. The Y plane stays bit-identical (verify the max Y diff is 0), so detail and sharpness are untouched.
- The warm (gold/brown) chroma is rotated toward the target hue: the angle from gold is compressed ×0.5, magnitude ×0.82.
- Kept as they were: fixed emoji circles; yellow caption fill and red caption words (bright, or red next to a black stroke); Preppy (the red outline plus a 14 px zone, which protects the flame).
- Widening the red-caption keep left gold halos around the stroke, so keep it narrow (angle 0.6, dilation 2).
- Encode losslessly first, then do the final export.

## 23. Footage quality rules (this user notices any loss; apply to every edit over their video)

- **No grading and no darkening layers** over the footage. That includes "a bit of shadow" gradients: the top gradient in ResourcesReel darkened the top of the frame by about 40%. Use `clean: true`: there are no gradients and no blurred text or icon shadows; legibility comes from crisp outlines (WebkitTextStroke) and hard offset drops only.
- **Composite in the source's native 4:2:0:** `[1:v]scale=out_color_matrix=bt709:out_range=tv,format=yuva420p[ov];[0:v][ov]overlay=format=yuv420`. A yuv444 overlay followed by format=yuv420 resamples the source chroma and softens it.
- **Default export = the user's CapCut settings:** 1080p, 30 fps, 12 Mbps, AI ultra HD off, optical flow off.
  - Use two-pass x264 `-preset slow -tune film -profile:v high -b:v 12M -maxrate 18M -bufsize 24M`, `fps=30`, BT.709 limited-range tags, `-an` if silent. Expect about 27 MB for 18 s.
  - Offer a CRF 8 "master" (~50 Mbps) only if the user asks for maximum quality.
- **Verify** against the source in an overlay-free area. Expect luma PSNR ≈ 46 dB at 12 Mbps (≈ 52 dB for a CRF 8 master) and chroma ≥ 54 dB. Also check that the brightness in the top area matches the source.

- **Reading a low PSNR:** before blaming the pipeline, compute per-frame PSNR (`psnr=stats_file=`) and sort it. Ladder pops slide across the frame, so a "graphics-free" crop can still catch a moving card for a few frames and drag the average down (here 38 dB average vs 48 dB typical per frame). For comparison, a plain 12 Mbps re-encode of the same source gives the ceiling.


## 24. Style S: angry-teacher whiteboard (`AngryBoardReel`, `src/AngryBoard.tsx`)
Reference: the user's "Zaybal qilding? / You're pissing me off!" egg-teacher reel. It has a cream paper vignette, and a black marker writes a **red** Uzbek phrase (wavy underline), then a **blue** English line, then a small **grey** note. It also has stick-figure doodles, an angry emoji and a small mascot bottom-left. The voice is a loud, rude teacher.

Used to remake a paper-collage IELTS explainer ("3 ta sir": Reading qat'iy so'zlar, Listening "wait, actually" → 2nd variant, Speaking → Goprep mock tests, AI band descriptors, CTA) "in the angry way".
- **Voice:** write a short, shouting script per scene (rude-teacher phrasing: "Kalla yo‘qmi?!", "Tushundingmi?!", "Uxlab o‘tirma!"). Generate it with `tools/tts.py uz-UZ-SardorNeural sN.txt sN.mp3 +12%`, one file per scene.
  - Trim each file's lead and tail, then place the scenes 0.5 s apart.
  - Polish with `acompressor` + `volume` + `alimiter`, aiming for about −18 dB mean and −1.5 dB peak.
  - Scene and line times come from the word timings.
- **Props:**
  - `scenes[{start, end, items[]}]`. Each item is a text line `{type: 'text', text, color: red|blue|grey|green, y, at, size?, dur?}` or a doodle `{type: 'doodle', kind, at, x, y, s?, text?, times?, img?}`.
  - Doodle kinds: stick (with "?" or a speech bubble), score, boxes, cross, circle, laptop, cards, paper (red underlines and GRAMMAR/VOCAB/COHERENCE tags at `times`), img, big, emoji.
  - `punches` (the mascot shakes and grows, plus an SFX hit), `env` (the per-frame voice RMS 0..1, so the mascot bobs while talking), `mascot`, `brand`.
- **Layout:** red titles at y 220, blue at 372, grey at 500, doodles around 700–1000, angry punch lines at about 1180–1360. Keep the mascot zone (x < 340, y > 1500) clear.
  - Patrick Hand turns "AI" into "Al": write "A.I.".
- **Mascot:** `logos/preppy_angry_clean.png`, the angry Preppy with its semi-transparent box removed (flood-fill the near-white border region).
- **SFX** (`public/sfx.wav`, mixed under the VO):
  - a marker scribble (band-passed noise with a 5.5 Hz stroke rhythm) at −20 dB for each written line;
  - a pop at −15 dB for each doodle and stagger;
  - a soft boom at −16 dB on each punch;
  - a whoosh at −17 dB into each scene.
- **Render:** it's a fully generated video with no footage, so render straight from Remotion (`--codec=h264 --video-bitrate=12M`). Flat paper compresses to about 4.5 Mbps whatever the target.
- Example: `examples/angry-board-3sir.props.json` + `.tts.txt`. `env` is stripped there; recompute it from the VO.

- **User's own ElevenLabs voice (preferred over edge-tts):** the session proxy injects the ElevenLabs key, so call `api.elevenlabs.io` directly with a placeholder `xi-api-key`.
  - Voice: **"Adizzbek - hikoya va instagram video"** (`v4cqTf6wc2CXwA2tR7TF`, male, Uzbek). Only `eleven_v4` accepts `language_code: "uz"` (v3 refuses it).
  - Use `POST /v1/text-to-speech/{id}/with-timestamps?output_format=mp3_44100_128`. The 192k format needs the Creator tier.
  - Write normal spelling (IELTS, Goprep.gg, 8); it pronounces those fine.
  - Build word timings from `alignment.characters` / `character_start_times_seconds`.
  - To re-time an existing board to a new voice: align old and new word lists with difflib, then map every item `at` / `times` / punch through a piecewise-linear old→new time map per scene.
  - Example: `examples/angry-board-3sir-adizzbek.props.json`.
  - Whisper-medium transcribes this voice's Uzbek badly. Don't use it to judge quality.
- **Second idea in this style:** "Writing'da bu 5 so'zni ishlatma!" (very good → Excellent, a lot of → A significant number of, kids → children, I think → It can be argued that, gonna/wanna → going to/want to), ending on Goprep's AI check and a CTA.
  - Per-word scene: red title "N. word" at y 220; grey note at 500; `cross` doodle of the bad word at about 820 (`s 1.25`); a green "→ better word" line at 1090; an optional angry punch line plus 😡 at 1330.
  - Long words now auto-fit inside the cross and circle doodles (`textLength`).
  - Example: `examples/angry-board-writing-5-words.props.json` + `.script.txt` (Adizzbek voice, 57 s).
- **Uzbek register (user rule, 2026-11-25):** write the angry-teacher scripts in natural, informal spoken Uzbek, not translated or "odd" Uzbek.
  - Use "sen" forms and real street phrasing: "Haliyam … yozib yuribsanmi?!", "Kallang ishlayaptimi o'zi?!", "ballingni qirqib tashlaydi", "Qara, …", "xo'pmi?!", "Bas qil!", "Uxlab qolma!", "O'rtog'ingga ham tashlab qo'y!".
  - Avoid calques like "Bu og'zaki gap", "Kalla yo'qmi", "taklif qiladi" or "Do'stingga yubor".
  - Keep the on-screen lines in the same register.
- **Pronunciation QA (user rule: every Uzbek and English word must be read correctly):** `tools/elevenlabs.py` has `tts()` (Adizzbek, eleven_v4, uz, with `previous_text` for continuity).
  - ElevenLabs speech-to-text isn't permitted on this key, so check with local faster-whisper **large-v3**. Medium can't follow this voice's Uzbek.
  - Transcribe each scene with `language='uz'`. Cut every English phrase by its alignment times, pad 0.5 s and transcribe it with `language='en'`.
  - Findings with this voice: phrases like very good, Excellent, a significant number of, It can be argued that, children and IELTS Runner read correctly. **The uz voice cannot say "IELTS" reliably.** "IELTSdan", "Ayelts'dan", "Aylts'dan" and "Ay-elts'dan" each come out differently on every take, and the user heard it as wrong. **Rule: keep the word IELTS out of the voiceover.** Phrase around it ("yettini orzu ham qilma" while the screen shows "IELTS 7"; "Runner o'yini" while the screen shows "IELTS Runner"). If it must be spoken, splice in a `language_code: 'en'` take of just "IELTS" (that one is correct).
- **Viral + Goprep tie-in pattern (user rule: mention Goprep.gg through the video, linked to its sections):**
  - Hook: "To'xta! … IELTS'dan yettini orzu ham qilma! Beshinchisi eng yomoni — oxirigacha ko'r!" (an open loop).
  - "N/5" titles.
  - Section beats between the items, using the new `screen` doodle (a hand-drawn browser window `goprep.gg/<mode>`):
    - `writing`: flagged words with green suggestion chips and a VOCAB tag;
    - `speaking`: Preppy, a mic, a live waveform and a MOCK TEST tag (`img`);
    - `game`: the IELTS Runner tile (`img`).
  - Comment-bait CTA ("Kommentda yoz — sen qaysi birini ishlatarding?").
  - Scene gap 0.3 s. A click + sparkle lands on each screen, and a "correct" chime on each green line.
  - Example: `examples/angry-board-writing-5-words.props.json` + `.script.txt` (76 s).
- **Fast-motion / fast-read version (user preference):** `fast: true` on `AngryBoardReel` writes lines about 2× faster and draws doodles in 10 frames. Scenes hard-cut with a punch-in zoom (1.14 → 1), and the camera kicks and jitters on punches.
  - Voice: `voice_settings.speed: 1.2` barely changes eleven_v4's length, so time-stretch each line with `rubberband=tempo=1.15` (pitch kept) and divide the word timings by 1.15.
  - Scene gap 0.12 s, a shorter whoosh, a faster scribble rhythm. The 76 s cut becomes 63 s.
- **Spliced "IELTS" (verified):** `tools/angry_vo.py` builds each scene from `(lang, text)` parts.
  - Uzbek parts use `uz`; the word "IELTS" alone uses `en`, with `previous_text`/`next_text` for prosody. Each part is trimmed to speech (−30 ms / +50 ms) and joined with 40 ms gaps.
  - Whisper large-v3 then hears "Lekin IELTS Speaking'da…" correctly in both uz and en. Use this whenever the user wants IELTS spoken.
- **"How to say an Uzbek word in English" format (user idea: "Hezalak"):**
  - Open on "Ey ahmoq bola!" + "Hezalak inglizchada?". Sprinkle "Kallang ishlaydimi?!" between lines (the user asked for it).
  - Then the meaning, the street words (wimp, chicken 🐔) and "IELTS Speaking'da" with the slang crossed out (+ a wrong buzzer).
  - Then the exam words with example sentences (coward, timid), an "eslab qol" recap, the Goprep Speaking + Runner screens and a "Keyingi so'z qaysi bo'lsin?" comment CTA.
  - Fast mode, 51 s. Example: `examples/angry-board-hezalak.props.json` + `.script.txt`.
- **Chalkboard variant (`theme: 'chalk'`)**, for "same idea, a bit different visuals":
  - A dark green board with a striped wooden frame, a chalk ledge and a soft smudge texture. Text colours become pastel chalk (pink, blue, off-white, lime). The marker becomes a chalk stick.
  - A dusty alpha-noise mask (`CHALK_MASK`) covers everything written. Paper doodles keep dark text so they stay readable.
  - SFX: a gritty chalk scratch (band 2.5–9 kHz with random crackle) instead of the marker scribble, plus a wrong buzzer on crosses.
- **"More angry" voice:** `voice_settings {speed 1.2, stability 0.3, similarity_boost 0.8, style 0.65}` on eleven_v4 (already in `tools/angry_vo.py`).
  - The angrier read slurs the spliced "IELTS" more often: regenerate that scene until large-v3 hears IELTS in both the uz and en passes (3 of 4 tries failed here).
  - Script register: "Ey ahmoq bola!", "Qulog'ingni och!", "Tushundingmi, ahmoq?!", "pulingni sovurma", "xatoingni yuzingga aytadi", "Kallang ishlasa — kir!".
  - Example: `examples/angry-board-3sir-chalk.props.json` + `.script.txt` (49 s).


## 25. Style T: app-reveal meme reel (`AppRevealReel`, `src/AppReveal.tsx`)
Reference: "Hazillashyabsanmi 😅🤔 3 oyda A1 dan C1 ga chiqib bo'lmaydi". It's a short thinking-pose clip with a white rounded hook box, then a black screen where each app gets about 3 s:
- Each app's beat:
  - The logo spins in with a motion-blur trail.
  - At +0.6 s a reaction emoji pops below it (💀 or 🤯).
  - At +0.9 s a white description box appears above ("APP NAME" in red – one line of what it does), and the logo turns greyscale (graphics only).
- **User rule:** make **2 of the 4 platforms Goprep.gg**: Goprep.gg (Writing AI check against band descriptors) and Preppy AI (Goprep.gg Speaking mock test). Keep two outside apps for credibility, e.g. Langeek (`co.app.langeek`, official Play icon in `logos/langeek.png`) and Ororo TV (App Store icon in `logos/ororo.png`).
- **Props:**
  - `clipEnd` (end of the user's clip).
  - `hook {lines, y, emoji}`; `*text*` turns red. Place the box on the chest, under the chin and hand (y 1400 in a close car selfie).
  - `apps[{name, desc, logo, at, react, bg?, radius?}]`, spaced 3.0 s on a 120 bpm grid.
- **Composite:** pad the short clip with black (`tpad=stop=-1:stop_mode=add:color=black`) so `overlay shortest=1` runs to the overlay's end.
- **Audio:** the reference's music is a third-party track, so don't lift it. Use `tools/music.py out.wav <dur> 120 house` at −6 dB plus SFX: a whoosh into each logo, a soft boom on landing, a pop on the reaction, and a click on the box.
  - Keep audio out of the props for the overlay render (missing public files break the render). Mux the mix with ffmpeg.
  - Tell the user they can swap in a trending sound inside Instagram/TikTok.
- Example: `examples/app-reveal-goprep.props.json`.
- **When the user explicitly asks for the reference's own music:** extract it (`-vn` → wav), delay it by (user clip end − reference clip end), and time the app beats to the reference's logo changes plus that delay (here 3.9 / 6.3 / 8.8 / 10.8 s, end 13.0).
  - Keep the SFX light under it: whoosh −16, pop −15, click −12.
  - Mention once that the platform may mute or claim a copyrighted track, and that adding the same sound in-app avoids it.
  - App swap used: Quizlet (App Store icon, `logos/quizlet.png`) instead of Ororo TV.
- **Listening tier picks (user update, 2026-12-05):** YOMON Netflix (`logos/netflix.png`, App Store icon cropped inside its border), YAXSHI "BBC Podcast" (`logos/bbc_sounds.png`, the official BBC Sounds Play icon), AJOYIB Goprep.gg. Use these instead of Instagram / YouTube for IELTS Listening from now on.


## 26. Style U: aesthetic journal list (`AestheticListReel`, `src/AestheticList.tsx`)
For restyling the user's own handmade list edits ("IELTSdan 8 olish va Boy bo'lish uchun: 1…6"), where the footage is letterboxed (picture band y 551–1368) and the old list is burned into the right half of the picture.
- **Page:** the letterbox bars become a warm cream page (#F3ECE1), with a hairline frame around the picture band. The picture band itself is never tinted.
- **Title block (top bar):** a spaced terracotta eyebrow ("6 TA ODDIY ODAT"), a two-line Fraunces 600 title, and a Sacramento script accent that writes on ("kundalik ritual").
- **List card:** an opaque card (#FBF7F0, radius 26, hairline) at `card {x: 496, y: 596, w: 548, h: 728}`, fully covering the burned-in list. Each row has an italic terracotta numeral, Fraunces 500 33 px text that writes on left to right, an inline Twemoji or brand icon, and hairline dividers. The item being spoken gets a soft terracotta highlighter underline.
  - Reveal each item at its spoken onset (RMS segments). The user's own edit showed them one line late.
- **Bottom bar:** progress dots (the current one stretched), "k / 6" in italic serif, and a "goprep.gg" script signature.
- **SFX (light):** a whoosh in, a click + soft pop per item, a sparkle on the last. The voice stays at full level.
- Keep the user's item wording. Shorten only line-wrapped tails ("Bomdoddan keyin dars"). Use Goprep / Preppy / IELTS Runner icons on the platform items.
- Example: `examples/aesthetic-list-restyle.props.json`.
- **"Only change the font and icons" (user correction, 2026-12-06):** when the user asks to restyle their own list edit, keep their layout, timing and letterbox exactly. Don't add pages, cards or new elements (the cream journal version was rejected).
  - Use `BurnedListReel` (`src/BurnedListRestyle.tsx`) with `tools/clean_plate.py`.
  - Clean plate: inpaint the title and numerals from the first frame, fill items from the first frame through last-vs-first diffs, and mask emoji boxes whole. Overlay the RGBA plate in ffmpeg, then the new text.
  - New type: a white Fraunces 600 title with a gold italic second line, gold italic Fraunces numerals, Montserrat 700 28 px single-line items, real app icons (Goprep / Preppy / Runner) and Twemoji.
  - Keep a thin dark stroke and no shadow. Keep the user's item times (here 3.0 / 4.53 / 6.43 / 8.33 / 10.5 / 12.23). Stream-copy the audio.
  - Example: `examples/burned-list-font-restyle.props.json` (plate boxes: titles `660:780:520:1070,820:1250:540:610`, items `810:1270:600:1075`, emoji `712:782:626:694,982:1026:886:944`).
- **Writing tier picks (user update, 2026-12-07):** YOMON Notebook (Twemoji 📓 `emoji/1f4d3.svg`), YAXSHI ChatGPT, AJOYIB Goprep.gg. With the Listening picks above, these are the user's defaults. Example: `examples/ielts-tiers-tshirt-4topics.props.json`.
- **"AI vs AI" argument clip** (a phone Preppy and a laptop Preppy talking to each other): read the exact lines from the laptop's on-screen transcript (crop the transcript strip once per second and tile it). The laptop's "YOU" line is the phone's speech as misheard by the AI, so don't trust it.
  - Captions go on the dark keyboard (y 1650), each prefixed with a speaker icon (💻 laptop / 📲 phone; 📱 renders as a thin bar). The escalating "NIMAAA?!" ending goes in yellow with 🤯/🔥.
  - The hook "2 ta AI **janjallashib qoldi** 😂" sits over the curtain (y 330) for the whole clip. Stream-copy the audio.
  - Example: `examples/preppy-vs-preppy-captions.props.json`.

## 27. Style V: "N essentials I actually use ♥" board (`EssentialsReel`, `src/EssentialsBoard.tsx`)

From a beige minimal product infographic ("5 prayer essentials / I actually use ♥"). Use it when the user wants the table "in this aesthetic/infographic style".

- **Card:** solid warm cream `#F3ECE3`, radius 34, 2 px hairline border, no shadow. Put it in the clear lower part (car/side shot: `card {x:40, y:860, w:1000, h:990}`, under the chin). It springs up from the bottom at `inAt` (0.1 s) with a soft whoosh.
- **Header:** Playfair Display 500 80 px title ("4 IELTS essentials"), then an Allura 76 px script line ("I actually use") that writes on left to right, plus a tan heart.
- **2×2 grid, mirrored like the reference.** Left column: text, then arrow →, then tile. Right column: tile, then ← arrow, then right-aligned text. The tiles sit in the centre.
  - Each item: a brown numbered circle (`#7A5A3A`), the skill in bold Montserrat 44, the app in brown 32, and a 26 px description.
  - A thin curved arrow draws on toward a white 176 px rounded app tile.
- **Timing:** the number, skill text and arrow appear on the skill word (`at`, click −9). The app tile pops (spring and rotate) and the app name appears on the app word (`appAt`, pop −14 + correct −14). Add a sparkle −17 on the last tile.
  - Until a tile pops, a faint dashed slot shows where it will go.
- **Text width:** keep `TW` ≤ 262 with the tiles 6 px off the centre gap. Wider text runs into the tiles.
- **Footer:** a bottom pill reads "All the links are in the description 🔗" (tan, 55%).
- **Output:** render with `overlayOnly` and use the §23 composite. Outside the card, PSNR is ≈ 50 dB.
- **Size and language:** the user prefers it smaller and short, with Uzbek text. Use `scale: 0.78` (the layout is authored at w=1000; card x/y give the on-screen top-left, e.g. `{x:150, y:1120, w:1000, h:850}`).
  - Uzbek labels: Tinglash / O‘qish / Yozish / Gapirish.
  - Keep each description to one short line ("bepul podkastlar").
  - Title "4 ta IELTS manbasi", script "o'zim ishlataman ♥", CTA "Linklar izohda 🔗".
- Example: `examples/ielts-essentials-board-car.props.json` (Listening→YouTube, Reading→Goprep.gg, Writing→Goprep.gg, Speaking→Preppy AI).

## 28. Style W: hand-written study-notes page (`NotesReel`, `src/NotesBoard.tsx`)

From the "Sentences and its kinds" notes infographic. Use it when the user wants a scene animated "according to the audio" in a notebook/notes style.

- **Look:** cream ruled paper (`#FBF5EE`, blue rule every 47 px). The title is in Caveat 700 at 132 px with a pink wavy underline; the body is Patrick Hand.
  - Leaf and sprig line doodles draw on, and a pink scalloped quote cloud sits top right.
  - Coloured wobbly SVG boxes (`HandBox`) draw on, alongside a pink ribbon banner, ★ section labels, numbered circles, dashed answer pills and ✓ / ✗ stamps.
  - The CTA is a red pill with a logo, followed by a "☆ … ☆" line.
- **User's clip:** crop it square to the interesting part (e.g. the laptop screen) at 460 px. Use `tpad=stop_mode=clone` so it holds on its last frame. Put it in a hand-drawn frame labelled with ★.
- **Audio sync:** read the on-screen transcript to get the exact words. Whisper misheard "yoki" as "Yogi", and missed the Uzbek lead-in.
  - The quote box writes each spoken line at its timestamp. The banner shows the question, and each card appears on its sentence.
  - After the audio ends, add a tail of about 4 s: a "Javobingiz qaysi? 🤔" hint, then ✓/✗ stamps (correct+sparkle / wrong), rule boxes (one with a spiral binding) and the CTA.
- **Render:** the full composition (`--codec=prores --prores-profile=hq`), then two-pass x264 at 12M. Mix the clip's audio, padded to the end, with the SFX in numpy.
- Example: `examples/do-or-make-notes.props.json`. Preppy asks "Qaysi biri to'g'ri? I do my homework yoki I make my homework?", and the answer is DO.

## 29. Style A2: "VOX style" quiz animated to a clip's audio (`VoxQuizReel`, `src/VoxQuiz.tsx`)

"VOX style" is the user's name for their reference folder (`D:\VOX style\…`). Its first reel is **Style A** (orange hero, grid board, kinetic word drops, a huge orange punch word, “LINK” CTA). When the user says "vox style" + "animate according to the audio", they mean this look, driven word by word by the clip's own audio. It is not the Vox Media collage look.

- **Scenes (hard cuts):**
  1. Hero on `HERO_BG`: a white hook ("BU SAVOLDA" + italic "ko‘pchilik adashadi"), the clip in a white-bordered card, white pills ("goprep.gg", "Preppy 🔥"), and a light leak into the next scene.
  2. Question board: an orange label "Preppy so‘raydi:" and "Qaysi biri / to‘g‘ri?" on each spoken word, with the clip card under it.
  3. Option A: letter circle + "variant", then "I" / **DO** (orange punch 1.45→1 with blur, flash, shake) / "my homework", each on its word.
  4. "YOKI?": a huge white punch on orange, plus an ink "?" that spins in.
  5. Option B: same as A (**MAKE**).
  6. Decide board: both options as cards and a 3-2-1 countdown circle (red at 1).
  7. Verdict: the wrong card gets a red strike, a ✗ and a shake; the right one fills orange with a ✓ and sparks. Rule lines follow ("DO vazifa, ish bajarish" / "MAKE yangi narsa yaratish").
  8. Style A CTA: "SAYT HAVOLASINI" / *olmoqchi bo‘lsangiz* / “LINK”, then a comment box types LINK.
- **Clip:** crop the laptop screen square from the 4K source (`crop=1600:1600:190:700,scale=1080:1080,tpad=stop_mode=clone`). The card plays the clip at the global frame (no Sequence/startFrom), so the clip stays in sync with the audio.
- **Timing:** silence-gate the audio with an RMS envelope (50 ms) and run windowed whisper per phrase. Plain whisper put "I" 0.7 s early and heard "yoki" as "Yogi".
  - Preppy: 1.50–2.55. "I do my homework": 3.00–4.15. "yoki": 4.70. "I make my homework": 5.45–6.50.
  - After the audio, add about a 6 s tail (verdict + CTA).
- **Viral SFX (all synthesized: `tools/viral_sfx.py`, now with tick / riser / punch / key):**
  - boom + pops on the hook; a whoosh into every cut; a punch on DO/MAKE; a boom on YOKI;
  - ticks on the countdown, plus a riser; wrong / correct + sparkle on the verdict;
  - pops on the rules; sparkle + boom on LINK; key taps while the comment types.
  - Mix in numpy onto the padded clip audio with the effects-only limiter.
- **Render:** the full composition as ProRes HQ, then two-pass x264 at 12M, 1080×1920, 30 fps.
- **No drop shadows** (crisp borders only). Words never appear all at once.
- Example: `examples/vox-quiz-do-or-make.props.json`.

## 30. Style X: "Agar BU kerak bo'lsa → BUNDAN foydalan" (`NeedUseReel`, `src/NeedUse.tsx`)

Use it for a talking head that repeats "(Agar) bu kerak bo'lsa, bundan foydalan" with a raised finger on one side and a point to the other, then ends on "Hammasi kerak bo'lsa → mana bu". The speech never names the things, so the edit supplies them. First case (2026-12-20, mall take): Lug'at → IELTS Runner, Listening → BBC Podcast, Speaking → Preppy AI, then Hammasi (Listening, Reading, Writing, Speaking chips) → **Goprep.gg**. The final "all of it" always goes to our brand.
- **User correction: the NEED is a band score, not a skill.** "If you want this" means the score: 5, then 6, then 8. Use `need.score` (big Montserrat 900 number, e.g. "5.0") with a colour that warms to green (5 orange `#FF7A00`, 6 amber `#E0A800`, 8 green `#1DB954`), plus the label "IELTS band". The apps go up in level: 5.0 → Duolingo, 6.0 → IELTS Runner, 8.0 → Preppy AI. "Hammasi kerak bo'lsa?" → Goprep.gg with the four skill chips. The emoji + skill NEED card is only the fallback.
- A white NEED card (Twemoji + skill, yellow "KERAK BO'LSA" tag) pops on the raised-finger side (`needSide`). It appears as the finger goes up, on the first word.
- The APP card (logo + name, green "FOYDALAN ✓" tag, green ring) pops on the other side only once the pointing pose has settled, ~0.1 s after.
- Both cards sit at `cardY` 600 beside the head, clear of the face.
- Finale: a "Hammasi kerak bo'lsa?" pill, 4 skill chips that pop on both sides, then the chips fly into one big brand card at `brand.y` (where the speaker points down, at the chest) as it pops.
- Timing: whisper often garbles this take (a mall echo), so window it per phrase. Find the poses with a 10 fps torso strip and skin-centroid x: the finger-up side vs the point side shift the centroid by ~40 px even with a busy background.
- SFX: pop on each NEED card, pop + correct on each APP card, a click on each new item, whoosh + chip pops on the finale, then whoosh, pop, correct and sparkle on the brand card.
- **"Hammasi kerak bo'lsa, OBUNA BO'L" ending** (2026-12-25 batch): the last line of the standard take is "Agar hammasi kerak bo'lsa, **obuna bo'l**" (subscribe), not "mana bu". Whisper hears "abuna", and a "mana bu" prompt pulls it the wrong way; compare `avg_logprob` ("obuna bo'l" won on every take). Use `finale.cta` = `{text:"OBUNA BO‘L", at:<"obuna" onset>, tapAt:<"bo'l" onset>, y:1080}` with no `brand`. A red bell button pops, a 👆 taps it, and it turns grey "OBUNA BO‘LINDI ✓" with a bell wobble. Set `chips` to the three app logos shown (Duolingo / IELTS Runner / Preppy AI); they fly into the button. SFX: whoosh into the button, pop, then click, ding and sparkle on the tap. Only use the Goprep.gg `brand` ending when he actually says "Goprep.gg'dan foydalan". Example: `examples/need-use-obuna-cta.props.json`.
- **Score take with a spoken finale score** (2026-12-23, slatted wooden wall): "…Agar 8.5 kerak bo'lsa, Goprep.gg'dan foydalan." Keep 5.0 / 6.0 / 8.0 for the three beats (the user's rule), and make the finale `title` "IELTS 8.5 kerak bo'lsa?" with `chips: []` and the Goprep.gg brand card when he points at the camera. Whisper `uz` garbles the number. Test candidates in a window and compare `avg_logprob` ("8.5" won at −0.20 against "hammasi" at −0.37). On a wood or skin-toned wall the skin centroid fails, so read the poses from labelled 10 fps torso strips. Example: `examples/need-use-scores-8-5-goprep.props.json`.
- **Split-screen "me vs me" dialogue** (2026-12-20): the left panel (x 0–490) says the skill and the right panel answers with the app ("Speaking — Preppy AI, Vocabulary — IELTS Runner, Reading — Goprep.gg, Writing — Goprep.gg"). Use NeedUse with no finale: `needTag: "IELTS"`, `appTag: "FOYDALAN ✓"`, and `cardY: 360` so the cards sit above both hoods instead of on the faces. Take the times from a 50 ms RMS envelope (each spoken word is its own burst), not from whisper, whose windowed timings drift ±0.5 s on short words. Example: `examples/need-use-split-screen.props.json`.
- Clean (no shadows, thin outlines). Composite colour-exact via `overlayOnly`.
- Example: `examples/need-use-goprep.props.json`.

## 31. Batch "cut + louder + click" pass (applies to any talking take when the user says "needed parts cut", "voice is low", "add click")

The 2026-12-25 batch was 14 raw phone takes. It held app lists → `ScoreTableReel`, kerak bo'lsa → `NeedUseReel`, and rasvo/bo'ladi/voobshe zo'r → `TiersReel`. Some files were the user's own CapCut exports of other raw takes in the batch (`lv_*` files at −10 LUFS, already tightened). Do not cut those again; only re-level and add SFX.
- **Timing source: envelope word bursts, not whisper.** Whisper word timestamps on these mall clips drift 0.3–0.6 s early, worse later in the clip. Use a 200–4000 Hz band-pass with 10 ms RMS bins. The threshold is noise floor + 0.3 × (p97 − floor), and bursts closer than 0.2 s merge. List takes give exactly one burst per spoken word ("Listening", "YouTube", …), so map bursts to the expected word order. Row at the burst onset + 0.02, resource at its word's onset. Check any doubt with a windowed whisper pass (0.4 s pad, one word per window).
- **Pause removal:** cut every gap of 0.55 s or more between bursts, keeping 0.16 s on each side. Frame-snap the cuts. Leave intro hooks alone (door tap and turn, face-palm): set `hook` to the time he faces camera; no cuts or graphics before it. Trim the head to about 0.15–0.25 s before the first word, and the tail to about 0.3 s after the last. Drop an incomplete final phrase where the take stops mid-sentence (e.g. a 3rd "Agar bu…" cut off, or a tiers take that ends after "Speaking uchun rasvo").
- **Video cut:** do it in the composite, with no intermediate encode: `setpts=PTS-STARTPTS,select='between(t,a,b)+…',setpts=N/30/TB`, then lanczos scale to 1080×1920 (4K HEVC downscale; 720p sources upscale, plain lanczos, never AI). Map every props time through the keep-list. A gesture that lands inside a removed gap maps to the start of the next kept segment, which is the jump cut on "bundan", exactly where the app card should pop.
- **Voice level:** cut at 48 kHz with 6 ms fades. Then `highpass=f=75,acompressor=threshold=-24dB:ratio=2.5:attack=6:release=140`, then two-pass `loudnorm=I=-13:TP=-1.5:LRA=9` (linear). Raise SFX by about 6 dB from the old levels to match the louder voice, and keep the effects-only limiter. Result: about −12 LUFS, peak −0.3 dBFS.
- **PSNR check:** crop y 1795–1915 (the tiers topic pill sits at 1650–1745). 4K→1080 downscales land at about 41 dB at 12 Mbps, which is normal for dense mall detail.

