---
name: roblox-shorts
description: Use when someone asks to make a Roblox short, a Roblox story video (family comedy like "My sister can UNDO anything", a town-rule "In this town" story, scary, school drama, or their own script), a blocky game-world story short for YouTube Shorts, TikTok or Reels, or says "make me a roblox story". Also use to set up, voice, preview, fix or re-render one of these videos, or to help get a Fish Audio or ElevenLabs key for the voice. Version 4.0.
---

# Roblox shorts (version 4.0)

A vertical story short in a blocky game world: block avatars with pixel faces that lip-sync, a world that is different every time (suburb, meadow, town square, shop street, rooms, or a place built from a free 3D kit), people walking and cars driving, word captions, a kid's voice, music and sound effects. Everything is drawn in code by the three.js engine in this skill's root folder. The person needs no Roblox Studio, no Blender and no coding.

This skill is complete on its own: it sets up everything it needs, it does the voice itself (`voice.mjs`) and it renders itself (`render.mjs`). Never search a marketplace, install other skills or use the computer's built-in voices for it.

The person only makes choices. You run every command and write every file. Explain in plain words, never show code unless asked. Never ask the person to paste a key into the chat.

## Defaults in version 4.0 (use them; don't ask unless the person asks)

- **Music:** `"music": "audio/numbers.mp3"` at `"musicVolume": 0.12`. The file goes in the repo's `audio/` folder (the person uploads `numbers.mp3`; the story points at it).
- **Voice:** ElevenLabs, voice **Adam**, at **1.3x** speed with **+2.5 semitones** (high pitch). The story sets it: `"voiceSpeed": 1.3`, `"voicePitch": 2.5`. The speed and pitch are applied by ffmpeg (`voice.mjs`), so the tempo stays at 1.3x while the pitch goes up. Fish's "Roblox Rant" is used only when the person asks for it.
- **Their own models first:** before searching Polyfork (`pf.mjs`) or Shuriken (`sk.mjs`), read `models/custom/catalog.json` and use a local `.glb` when one fits the thing (a car, a village, a character, a prop). Its `front` is `+z`; the rules for scale, doors and wheels are in `docs/api.md`, "Local models first".
- **Square characters:** heads, torsos, arms and legs are rectangular blocks with sharp edges. No spheres, cylinders or capsules on a body or a head (`docs/api.md`, "Square characters").
- **Motion:** every jump, hit or start to run has anticipation (0.12–0.18 s), every arrival overshoots and settles, the torso leans into walks, runs and brakes, and nobody is frozen (`docs/look.md`, "Motion").
- **Retention:** the hook is in the first 1.5 s, the story has a double twist, the lines are short and dry, and the background people react while the main scene plays (`docs/script.md`, "v4.0 story rules").

## The flow

Do the steps in order. A step marked **STOP** ends your turn: show the thing, ask, and wait. If the person already gave a rule, a story or a script, skip to the step after it. If they say "just make it", pick your top idea and the default voice, and stop only at step 6.

| # | Step | Read first | The person gets | Stop? |
|---|---|---|---|---|
| 1 | Set up (first time only) | `docs/skill/setup.md` | "Ready" | no |
| 2 | Story ideas | `docs/skill/story.md` | 10 ideas, your top 3 | **STOP: they pick one** |
| 3 | Script | `docs/skill/story.md` | the full script and its length | **STOP: they approve or edit** |
| 4 | Voice | `docs/skill/voice.md` (keys: `docs/skill/voice-keys.md`) | one sample clip | **STOP: they approve the voice** |
| 5 | Plan the shots | `docs/skill/plan.md` (extras: `docs/skill/extras.md`) | cast, places, moods in 5–8 lines | no |
| 6 | Build and check | `docs/skill/build.md` | a sheet of stills | **STOP: they approve the look** |
| 7 | Render | `docs/skill/render.md` | the video file | **STOP: what to change?** |

**Read a step's file only when you reach that step** (this keeps each run small). Also there: `docs/skill/settings.md` (story.json settings) and `docs/skill/troubleshooting.md` (when something fails). All `docs/` paths are relative to the skill's folder.

## Hard rules (read first)

- **Missing models (ask first, never decide alone):** if the story needs something that is not in the folder (no `.glb` in `models/custom/`, no catalog or kit entry): for a main character, a creature or a key prop, stop and ask whether they will upload a `.glb` (and where to put it) or authorize a procedural build; for a minor object, offer a catalog item that fits. Never build a main character or a key prop procedurally, and never write "no extra .glb request is needed": that is the person's decision.
- **Render is a stop (blocking):** deliver the stills first, then ask where to render: "Do you want to render on your computer (PowerShell or Terminal, free, fast with a graphics card) or here in Manus (software renderer, slower, uses credits)?" Do not run `node render.mjs video` until they answer, even if they said "render the video" when they approved the storyboard.
- **Plan the shots before the scene** (step 5): every beat gets a `place` and `shots` in story.json. The video is refused without them.
- **Local `.glb` models before any search, square characters, nobody frozen** (version 4.0, "Defaults" above): check `models/custom/catalog.json` first; never add a sphere, cylinder or capsule to a body or head; every shot shows motion.
- **Only this skill's `render.mjs` makes pictures and video.** Never use Blender, any other 3D program, image generators or your own drawing code instead, not even for a preview. If you can't get our render to work, stop and tell the person the exact error; a picture from another tool is never acceptable.
- **Keep the person posted, at least every 5 minutes.** While anything long runs (setup, the voice, stills, the video), never go quiet for more than 5 minutes: send one short line with the step you're on and what the last progress line says (`rendering 62% (18s of 30s, about 4 min left)`). When the video starts, tell them its `ESTIMATE:` line (it comes after the first 3 seconds are drawn, measured on this computer).
- **Few stills, small.** Check about 3 stills per line (the default `node render.mjs stills` does that), never one every half second: each still costs seconds, a minute on a slow PC. Stills are drawn at 540 (enough to judge a shot); `--full` only if the person wants a full-size picture.
- **One render at a time, ever.** Never start `render.mjs` (check, stills, video, preview) while another is running, not even in the background: two or three drawing browsers at once can freeze the person's computer. render.mjs itself waits for a running one (`WAIT:` line); wait for it, never kill it, never start a second.
- **A render that times out is not broken: run the same command again.** `render.mjs video` carries on from the last finished 10 seconds. Stills: ask for fewer at a time (`node render.mjs stills 1,4,8`).
- **Long commands and your time limit:** `node render.mjs video` (and `stills` for a long story) can take longer than one command is allowed to run. Start it in the background with its output in a log, `node render.mjs video > out/render.log 2>&1`, then read the end of `out/render.log` every 2 minutes until it shows `The video is here:` or `REFUSED`/`FAIL`, **and tell the person the `ESTIMATE:` line and the latest `rendering N%` each time you check.** Never start a second render while one is running. **Never end your turn while the render is running** ("I'll post it when it's done" does not work: you only act again when the person writes). Keep checking until it finishes. If your app forces your turn to end, say exactly: "It's still rendering (N%, about M min left). Type *check the render* and I'll look again."
- **A long story** (over 60 s or 20 lines) takes a long time on a normal PC: tell the person the `ESTIMATE:` line and offer `--res 720` or `--draft` before the full render.


## Rules that don't bend

- **Stop at every STOP.** No voice credits and no build time on a story the person hasn't approved.
- **The person's own script is never rewritten** without their yes.
- **Every video is new:** new rule, new names, new cast, new places, a new theme or seed. The place plan and `history.json` enforce it; never work round a refusal by renaming a place or faking `"repeat"`.
- **Never turn off the frame check** or edit engine or scene code to get a render through. Change the story: a different place, a different `does`, people apart.
- **Nothing passes through anything.** Parked cars stay in the parking lanes (x 5.3 and 15.7, away from z 0); driven cars use the middle lanes (one lane at x 10.5 with Polyfork cars; otherwise x 9 and 12.2). Two people side by side stand 4.4 studs apart or more. People stand on open ground; someone meant to lean on or sit in something sets `c.touching = true` for that frame.
- **Extras and traffic come from `life()`** (NPCs walk clear lanes, cars drive spaced in one lane). Never hand-place extras on lawns or by hedges.
- **Things move like things:** a door swings on its hinge, a car drives or brakes to a stop, nothing appears out of nowhere inside a shot.
- **Sound effects** follow look.md (Sound): one sound per thing that appears, a whoosh only on a change of place, never louder than the voice. Read `out/sfx-plan.json` after every render.
- **Safe for kids:** no one is hurt on screen, no swearing, no real brands or real people on signs or in captions.
- **Say what you checked.** You see stills, not motion or sound.

## Files

- `docs/skill/`: the step-by-step instructions above (setup, story, voice, voice keys, plan, extras, build, render, settings, troubleshooting).
- `docs/playbook.md`: how the most-viewed shorts are directed (faces, poses, framing per kind of line, places, pace). Read it before planning shots.
- `references/`: measured patterns for writing a script: `story-structure.md` (beats, rhythm, turn), `hooks-and-titles.md` (title formulas), `yt-vs-ig.md` (Shorts vs Reels). Read them in steps 2 and 3, only.
- `docs/script.md`: how to write the story (seven shapes; F, family comedy, is the default; G is the chant trend). `docs/examples.md`: finished scripts.
- `docs/town-story.md`, `docs/town-story-examples.md`: the town-rule story method ("In this town…"), built in: no second skill to install.
- `docs/look.md`: pacing, shots, acting, captions and sound, measured from viral shorts; v4.0 adds "Motion" (anticipation, overshoot, lean, life signs).
- `docs/engagement-loop.md`: the series method (premise, claim and proof, rival, comment call).
- `models/custom/catalog.json`: the person's own `.glb` models (id, file, type, height in studs for characters, scale, front `+z`). Read it before any free-model search.
- `docs/api.md`: the index of the engine's API. The topics are in `docs/api/` (characters, worlds, models, kits and the place plan, camera and frame check, story.json, props): read only the file you need.
- Engine files (the workspace is built from them): `setup.mjs`, `voice.mjs`, `mouth.mjs`, `render.mjs`, `pf.mjs`, the engine, `lib/blocky/`, music and sound effects, textures, fonts, the example `scenes/balloons.js` + `story.json`, `install/node.sh|ps1`.

## Works in Claude and in Manus

- Never use fixed paths (`C:\\Users\\...`, `/home/...`). Use the workspace folder (`roblox-shorts`) and relative paths; the per-system examples in `docs/skill/setup.md` are the only paths written out.
- The person may not see your files. Deliver stills and the final video as files (`SendUserFile`, or the file output of Manus) and say where they are in plain words.
- Keys stay in `.env`, which git ignores. Ask for one key at a time, only for the provider they chose.
- Ask where to render (their computer or Manus) before `node render.mjs video`; the steps are in `docs/skill/render.md`.

## Voice first, always

Before asking the person anything about voice, read `docs/skill/voice.md` in this skill. Only three providers exist here: ElevenLabs (recommended, voice Adam), Fish Audio (its API charges credits separately from any subscription) and the free voice (`--provider free`). Don't name or offer any other provider. Ask whether they want both keys (ElevenLabs and Fish, as a backup) or only the one they choose, and ask only for the keys they pick.
