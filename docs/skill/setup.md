# Setup (step 1, first time only)

### 1. Set up (first time only)

The workspace is the folder `roblox-shorts` in the person's home folder (`~/roblox-shorts` on Mac, `%USERPROFILE%\roblox-shorts` on Windows). If it already has `node_modules` and `setup.mjs`, **compare its `VERSION` file with this skill's `VERSION`**. The same: skip to step 2. Missing or different (the person updated the skill): update the workspace first: copy every engine file from this skill (not `SKILL.md`, `README.md` or `docs/`) over the workspace, **replacing** what is there, except `story.json`, `.env`, `history.json` and the folders `scenes/`, `voice/`, `out/`, `stills/` and `models/` (those are the person's). Then run `node setup.mjs` (step 3) and continue. Say "Updated your workspace to the new version". Without this the old engine stays and none of the fixes apply.

1. **Node.js.** Run this skill's Node check, which installs Node.js for this user only when the computer has none (no admin needed):
   - Mac or Linux: `bash <this skill>/install/node.sh`
   - Windows: `powershell -NoProfile -ExecutionPolicy Bypass -File <this skill>\template\install\node.ps1`

   Its last line is `NODE=<path>`. Use that path as `node` (and the `npm` next to it) for every command in this skill. A line starting with `FAILED:` says what to tell the person.
2. Copy the engine files of this skill (everything except `SKILL.md`, `README.md` and `docs/`) into the workspace. Never copy over a file that is already there (the person's `.env`, `history.json` and finished videos stay).
3. In the workspace run `node setup.mjs`. It installs three.js, a browser for drawing the frames, ffmpeg and the free voice (a few minutes and about 400 MB the first time), draws one test picture and prints `READY`. A line starting with `FAIL` says what to do. **Run it in the foreground and wait for it** (give the command a 20-minute limit); never start it in the background and tell the person you will notify them: you would never see it finish. Tell the person first: "Installing now. This takes 5 to 15 minutes depending on your internet." If nothing new is printed for 5 minutes, stop it and run `node setup.mjs` again: it is safe to repeat and carries on with what is already downloaded.
4. **The voice key.** Read `docs/skill/voice.md` first, then ask its question: which provider (ElevenLabs, Fish Audio or the free voice), and whether they want both keys as a backup. Ask only for the keys they choose.
5. Tell the person "Ready".

**One video at a time.** The video is built in the workspace itself (`story.json`, `voice/`, `scenes/<name>.js`, `stills/`, `out/`). Before starting a new story when the workspace already has one, move that video's `story.json`, `voice/`, `out/`, `stills/` and its scene file into `done/<its short name>/`, and put back the template's example `story.json`.
