# Voice (step 4)

### 4. Voice (STOP)

**Read this whole file before you ask anything about voice.** Use only the three providers listed here: ElevenLabs, Fish Audio and the free voice. Never name or offer others (OpenAI or any other): the skill can't use them.

Write `story.json` in the workspace: copy the shape of the template's `story.json`, one beat per sentence or phrase, every beat `"style": "town"`, without the `"example"` and `"seconds"` fields.

1. Run `node voice.mjs check`. It says which voices are ready (it never prints keys).
2. **Pick the voice provider (ask first, one message):**
   - **ElevenLabs (recommended, the default):** the voice Adam (`pNInz6obpgDQGcFmaJgB`), at the `"voiceSpeed"` and `"voicePitch"` of the story (1.3 and 2.5). Gives exact word times. Ask only for `ELEVENLABS_API_KEY`.
   - **Fish Audio:** the "Roblox Rant" kid voice. Fish's API charges per use, separately from any Fish subscription: say so before they add credit. Ask only for `FISH_AUDIO_API_KEY`.
   - **Free voice (no key):** `--provider free`. Say once: "The free voice works right now, and a key gives a better voice." Use it as the fallback when they have no key.
   - **Keys:** ask whether they want **both keys** (`ELEVENLABS_API_KEY` and `FISH_AUDIO_API_KEY`), so there is a backup if one runs out of credit. If they want only one, ask only for the key of the provider they chose. Never ask for a key they did not choose, and never print or repeat a key. Walk them through each one with **Getting a voice key** in `docs/skill/voice-keys.md`, one step at a time. Keys go in `.env` (ignored by git). Then run `node voice.mjs check`.
3. `node voice.mjs sample --text "<the first two sentences>"` and give them the file to listen to. Wait for an OK. (If they said "just make it", skip the sample: it spends voice credit for nothing.)
4. `node voice.mjs make --pause 0.08`, then read the words a minute it prints. The target is the story shape's pace in `docs/script.md` (240–270 for the default shape). Too slow: add `--speed 1.05` up to `1.3` (the free voice speaks slowly: it starts at 1.5 by itself; go up to 2.0 if the render still says too slow) and run again; too fast: lower it. In range, leave it. Fish takes vary, so check every time. `make` also writes `voice/mouth.json` (the lip-sync); after any re-voice run `node mouth.mjs` too.
