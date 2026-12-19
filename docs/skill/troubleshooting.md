# When something fails

## When something fails

- `Missing packages` or a module not found: run `node setup.mjs` again in the workspace.
- `voice/timing.json has N lines but story.json has M beats`: the lines changed after voicing; run `node voice.mjs make` again.
- `Failed to fetch dynamically imported module`: a beat names a scene file that doesn't exist.
- **Slow render:** every command prints `drawing with: …`. A graphics card's name there means it is in use (a 30 s video takes minutes). `drawing with: software` means no usable graphics card was found: the render then draws the 3D picture at 60 % size with lighter shadows by itself (about 3-4 times faster than full size, nearly the same look, captions stay sharp), and still takes much longer than with a card. Read the `ESTIMATE:` line to the person, offer `--draft` and a shorter video, and suggest updating the graphics driver. `--full` forces full size (several times slower). `FK_GL=d3d11` (Windows), `FK_GL=gl` or `FK_GL=vulkan` before the command tries one backend first; `FK_GL=software` forces the slow safe one if frames come out black or wrong.
- **`npm install did not finish` / `ENOTFOUND` / `ECONNRESET`:** a dropped connection. `setup.mjs` already retries 3 times; if it still fails, check the internet and run `node setup.mjs` again.
- **The rendering browser times out while starting** (no `drawing with:` line, or `did not answer`): you are probably running inside a sandbox (Codex's default in the ChatGPT app, or a workspace-write mode). The render needs full access to start its browser. Tell the person exactly: "Switch me to Full access (the permission menu under the message box), then say *try the render again*." If it still hangs with full access, run it with `FK_GL=software` (Windows PowerShell: `$env:FK_GL='software'; node render.mjs video`), which skips the graphics card.
- **`FAIL: the rendering browser could not start`:** run `node setup.mjs` (it installs the browser), then the same command again.
- **`net::ERR_ABORTED` or `FAIL: the renderer could not open its local page`** (Windows): a firewall or antivirus is blocking Node.js from talking to this computer. The render already retries 3 times. Tell the person: allow Node.js through Windows Firewall / their antivirus (it only talks to 127.0.0.1), then run the same command again.
- **`REFUSED: slower or flatter than the playbook`** with `PACE:` or `PLACES:` lines: do what each line says (more `d.cut` shots in the named lines, or voice it again with the `--speed` it gives), then render again. Only when the person asked for a slow, calm video: add `"pace": "<their reason>"` to story.json.
- **Stills work but the video doesn't:** read the `CLIP`, `FRAME`, `BIG` and `ISSUE` lines it prints, fix those shots, make stills of them again, then the video.
- **`ElevenLabs alignment not used: HTTP 401`:** the ElevenLabs key has no "Forced Alignment" access. The voice still works (lines are cut at the pauses); for exact word times, make a key with Forced Alignment on (Getting a voice key).
- **`OUT_OF_CREDITS`, an upgrade pop-up on fish.audio, or HTTP 402/429:** the voice account is out of credit or free minutes. Say so plainly and offer: the other provider, Fish by hand on another free account, or the free voice.
- **`NO_FILES` (Fish by hand):** the pieces weren't downloaded yet, or the browser saves somewhere else: put them in `voice/fish/` (any names, any order of download is fine as long as piece 1 was downloaded first), then run `node voice.mjs import`.
- **`PLACES: ... same as` / `REFUSED: fix the place plan`:** this video repeats a recent one. Pick another world kind, theme, seed or kit (never rename to dodge it).
- **The agent tool says "Our servers are experiencing high traffic" (Antigravity):** that is the tool's server, not this skill. Wait a minute and say "continue"; nothing is lost.
- **Windows: "Do you want to create this file?" when the `.env` opens in Notepad:** click Yes.
