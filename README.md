# RobloxAnimationUltimateSkill

The roblox-shorts skill (version 4.0) with the owner's own 3D models.

## Layout

- `SKILL.md`: the skill entry point (the flow, the hard rules, the defaults).
- `api.md`, `look.md`, `playbook.md`, `script.md`, `engagement-loop.md`, `town-story.md`: the rules and references the skill reads.
- Engine and render code (`render.mjs`, `voice.mjs`, `soundtrack.mjs`, `engine.js`, `classic.js`, ...), `story.json` (the example video), `VERSION`.
- `audio/numbers.mp3`: the default music (story.json `"music"`, volume 0.12).
- `models/custom/`: the owner's `.glb` models, indexed by `models/custom/catalog.json`
  (id, file, type, height in studs for characters, scale, front `+z`). Read the catalog before any Polyfork or Shuriken search.

## Notes

- The model types in `catalog.json` are guessed from names and size (`type_guessed: true`). Confirm each one, and mark characters, so they can be scaled to 5.2 studs.
- The engine's rounded bodies and round head are not changed yet; see `api.md`, "Square characters".
- Some engine paths (`/models/`, `/hair/`, `/vehicles/`) expect folders that this repo does not ship. Wire them up before relying on a model from `models/custom/`.
