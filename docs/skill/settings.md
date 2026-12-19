# Settings in story.json

## Settings in story.json

`"captions": false` (the scene draws the captions in this look), `"keys": [...]` (coloured key words: the rule's thing, names, counted numbers), `"caption"` for another caption style (api.md). Music: `"music": "audio/numbers.mp3"` (v4.0 default), `"musicVolume": 0.12`, `"sound": { "bed": "none", "music": -14 }`; no music: `"music": null` and `"sound": { "bed": "none", "music": false }`. Sound effects are automatic; `"sfx": false` turns them off. Voice: `"voice": { "provider": "fish" | "elevenlabs" | "free", "id": "<voice id>" }`, with `"voiceSpeed": 1.3` and `"voicePitch": 2.5` (semitones up, the tempo stays; `node voice.mjs make --pitch 0` turns the pitch off for one run).
