# Unique models

For a model that fits none of the other folders: a monster, a creature, a one-off thing for one story.

- Name the file `unique_<name>.glb` (lowercase, underscores, no spaces).
- Add it to `models/custom/catalog.json` with `"type": "unique"`, its real height in studs in `"height"` (not forced to 5.2: that is for people), `"front": "+z"`, and `"type_guessed": false` once you have checked it.
- Then run `node build-index.mjs` from the repo root. It writes `models/index.json`, so the engine can load the model by its `id`.

If the thing must move (walk, attack), see the animation note in `README.md`: a static model works now; clip playback is not built yet.
