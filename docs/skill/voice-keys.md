# Getting a voice key

## Getting a voice key

Keys live in a file named `.env` in the workspace folder, one per line. Create the file for the person (`touch ~/roblox-shorts/.env` then `open -e ~/roblox-shorts/.env` on Mac; on Windows `notepad %USERPROFILE%\roblox-shorts\.env`), and tell them to paste the line, save and close it. **Never ask them to paste a key into the chat.** Then run `node voice.mjs check` to confirm it says `set`.

**Fish Audio** (the "Roblox Rant" voice these shorts are known for). A free Fish account works **by hand** (step 4, "Fish by hand": about 7 minutes of speech a month, personal use). For the skill to do it automatically, the API needs credit:
1. Go to https://fish.audio and sign up (Google sign-in works).
2. Open https://fish.audio/app/api-keys and click **Create** (or **New API Key**). Copy the key.
3. Fish charges per use: add a little credit on the billing page if the account has none (a short costs cents).
4. In `.env` add: `FISH_AUDIO_API_KEY=<the key>`

**ElevenLabs:**
1. Go to https://elevenlabs.io and sign up (the free plan works for testing).
2. In the left menu, **Developers** → **API Keys** → **Create Key**. Name it, then set **Text to Speech: Access**, **Voices: Write**, **Voice Generation: Access** and **Forced Alignment: Access** (the exact word times for a Fish voice made by hand). Everything else stays No Access. **Create Key**, then **Copy**.
3. In `.env` add: `ELEVENLABS_API_KEY=<the key>`

If both are set, Fish is used unless `story.json` says `"voice": { "provider": "elevenlabs", "id": "<voice id>" }`.

**The "Roblox Rant" voice on ElevenLabs (a clone):** the free ElevenLabs plan can't use shared voices, so the raw voice
file is in the Discord (#free-skills). With an ElevenLabs plan that allows Instant Voice Clone:
1. ElevenLabs → **Voices** → **Create a voice** → **Instant Voice Clone**, upload the raw voice file, tick that you have the
   right to use it (the voice's maker allows it), name it "Roblox Rant", save.
2. Open the new voice, copy its **Voice ID**.
3. Put it in `story.json`: `"voice": { "provider": "elevenlabs", "id": "<that id>" }`.

**Voice errors:** `NO_KEY` or `AUTH_FAILED`: the key is missing or wrong; make a new one. `OUT_OF_CREDITS` (or HTTP 402/429 about quota): the plan is out of characters or credit; say so plainly and offer the free voice or the other provider.
