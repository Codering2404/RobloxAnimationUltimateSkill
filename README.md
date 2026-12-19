# RobloxAnimationUltimateSkill

The roblox-shorts skill (version 4.0) with the owner's own 3D models.

## Layout

- `SKILL.md`: the skill entry point (the flow, the hard rules, the defaults). `VERSION`: 4.0.0.
- `docs/`: the rules the skill reads: `api.md`, `look.md`, `playbook.md`, `script.md`, `engagement-loop.md`, `town-story.md`, `town-story-examples.md`, `examples.md`, `DIRECTING.md`.
- `*.mjs` at the root: the command-line tools (`voice.mjs`, `render.mjs`, `setup.mjs`, `pf.mjs`, `sk.mjs`, `character.mjs`, `plan-scene.mjs`, `mouth.mjs`, `lists.mjs`, `taste.mjs`, `genre.mjs`, ...). `engine.js` is the root engine entry.
- `lib/`: `ffmpeg.mjs`, `util.js`, `kit2d.js`, `kit3d.js`; `lib/blocky/`: the engine modules (`index.js` is the library the scenes import).
- `audio/`: `numbers.mp3` (default music, volume 0.12), `bg.mp3`, the sound code (`sfx.mjs`, `sfx-plan.mjs`, `sfx-mix.mjs`, `soundtrack.mjs`, `dsp.mjs`, `instruments.mjs`) and `sfx-kit/` (the sound effects).
- `faces/`: the face pack (`eyes-*.png`, `mouth-*.png`, `decal-*.png`, `pack.json`).
- `textures/`: surface textures (`*.jpg` with `_n` normal maps), `sky/day.hdr`, `trees/` (cut-out trees).
- `fonts/`: Montserrat and Lilita One, Patrick Hand (captions and text).
- `kits/`: the furniture models (`.gltf` + `.bin`).
- `references/`: measured story patterns (beats, rhythm, title formulas, Shorts vs Reels). Read in steps 2 and 3 only. The raw scripts and title lists are not stored (other channels' content).
- `models/custom/`: the owner's own `.glb` models, indexed by `models/custom/catalog.json` (id, file, type, height in studs for characters, scale, front `+z`). Read it before any Polyfork or Shuriken search. Run `node build-index.mjs` after changing it: the engine loads owner models by id from `models/index.json`. Folder `models/custom/unique/` is for models that fit no other folder (a monster, a creature).
  - `characters/` (`char_*`), `vehicles/` (`vehicle_*`), `environments/` (`env_*`), `props/` (`prop_*`). The first 95 files sit directly in `models/custom/`. `SOURCES.md` maps each new file to its original name.
- `animations/mixamo/`: 50 Mixamo clips as `.glb` (`anim_*.glb`), converted from FBX. They move only a model with a Mixamo rig (bones `mixamorig:*`); play them with `playClip` (docs/api/models-and-props.md, "Clips"). The owner's character GLBs do not have that rig.
- `outfits/`: the avatar outfit catalog (`catalog.json`). `hair/`: hair models index. `data`-like files at the root: `shuriken.json` (free kit list), `outfit.json`, `story.json` (the example video).
- `licenses/`: the licences of the bundled fonts and assets.

## Notes

- Types of the first 95 models (`type_guessed: true`) are guessed from names and size; confirm each, and mark characters so they can be scaled to 5.2 studs. The new models are typed by their names.
- The engine's rounded bodies and round head are not changed yet; see `docs/api.md`, "Square characters".
- Files the code loads but this repo does not ship yet: `models/index.json` (made by `pf.mjs` for Polyfork models, and by `node build-index.mjs` for the owner's models). Without them the engine uses its built-in boxes for those parts.
